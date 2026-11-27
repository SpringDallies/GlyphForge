import { ArrayBufferTarget, Muxer } from 'mp4-muxer';
import { renderFrame } from './pipeline';
import { engineState } from './store';
import { TextGridCapture } from './types';

function triggerDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

export function exportRaster(format: 'png' | 'jpg', scale: number): void {
  if (!engineState.source) return;
  const w = Math.max(1, Math.round(engineState.sourceW * scale));
  const h = Math.max(1, Math.round(engineState.sourceH * scale));
  const off = document.createElement('canvas');
  off.width = w;
  off.height = h;
  const prevW = engineState.sourceW;
  const prevH = engineState.sourceH;
  engineState.sourceW = w;
  engineState.sourceH = h;
  try {
    renderFrame(engineState, off, performance.now(), false);
  } finally {
    engineState.sourceW = prevW;
    engineState.sourceH = prevH;
  }
  const mime = format === 'jpg' ? 'image/jpeg' : 'image/png';
  off.toBlob(
    (blob) => {
      if (blob) triggerDownload(blob, `glyphforge-${engineState.renderMode}-${w}x${h}.${format}`);
    },
    mime,
    0.94,
  );
}

function buildTextOutput(grid: TextGridCapture, format: 'txt' | 'html' | 'svg' | 'json' | 'md'): { text: string; mime: string; ext: string } {
  const lines: string[] = [];
  for (let r = 0; r < grid.rows; r++) {
    let rowStr = '';
    for (let c = 0; c < grid.cols; c++) {
      rowStr += grid.ch[r * grid.cols + c] ?? ' ';
    }
    lines.push(rowStr);
  }
  const raw = lines.join('\n');

  if (format === 'txt') return { text: raw, mime: 'text/plain', ext: 'txt' };
  if (format === 'md') return { text: '```text\n' + raw + '\n```\n', mime: 'text/markdown', ext: 'md' };
  if (format === 'json') {
    return {
      text: JSON.stringify({ cols: grid.cols, rows: grid.rows, lines }, null, 2),
      mime: 'application/json',
      ext: 'json',
    };
  }
  if (format === 'svg') {
    const cw = 8;
    const ch = 13;
    const svgLines = lines
      .map((line, r) => {
        const esc = line.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        return `<text x="0" y="${(r + 1) * ch}" fill="#e5e7eb">${esc}</text>`;
      })
      .join('\n');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${grid.cols * cw}" height="${grid.rows * ch}" style="background:#050508;font-family:monospace;font-size:12px">\n${svgLines}\n</svg>`;
    return { text: svg, mime: 'image/svg+xml', ext: 'svg' };
  }

  // HTML
  const spans: string[] = [];
  for (let r = 0; r < grid.rows; r++) {
    let rowHtml = '';
    for (let c = 0; c < grid.cols; c++) {
      const idx = r * grid.cols + c;
      const char = (grid.ch[idx] ?? ' ').replace(/&/g, '&amp;').replace(/</g, '&lt;');
      const cr = grid.rgba[idx * 4];
      const cg = grid.rgba[idx * 4 + 1];
      const cb = grid.rgba[idx * 4 + 2];
      rowHtml += `<span style="color:rgb(${cr},${cg},${cb})">${char}</span>`;
    }
    spans.push(rowHtml);
  }
  const html = `<!doctype html><html><body style="background:#050508;margin:16px"><pre style="font:11px/1.1 monospace">${spans.join('\n')}</pre></body></html>`;
  return { text: html, mime: 'text/html', ext: 'html' };
}

export function exportTextFormat(format: 'txt' | 'html' | 'svg' | 'json' | 'md'): void {
  const off = document.createElement('canvas');
  const grid = renderFrame(engineState, off, 0, true);
  if (!grid || grid.drawn === 0) {
    throw new Error('Switch to a character style (Characters, Mixed, Braille, Block, Dots, Keycap) to export text/code.');
  }
  const { text, mime, ext } = buildTextOutput(grid, format);
  triggerDownload(new Blob([text], { type: `${mime};charset=utf-8` }), `glyphforge-${engineState.renderMode}.${ext}`);
}

export async function exportMP4(
  fps = 30,
  durationSec = 3,
  onProgress?: (pct: number) => void,
): Promise<void> {
  if (typeof VideoEncoder === 'undefined') {
    throw new Error('WebCodecs VideoEncoder is not supported in this browser.');
  }
  const w = Math.max(16, Math.floor(engineState.sourceW / 16) * 16);
  const h = Math.max(16, Math.floor(engineState.sourceH / 16) * 16);
  const totalFrames = Math.max(1, Math.round(fps * durationSec));

  const target = new ArrayBufferTarget();
  const muxer = new Muxer({
    target,
    video: { codec: 'avc', width: w, height: h },
    fastStart: 'in-memory',
  });

  const encoder = new VideoEncoder({
    output: (chunk, meta) => muxer.addVideoChunk(chunk, meta),
    error: (err) => console.error('VideoEncoder error:', err),
  });

  encoder.configure({
    codec: 'avc1.42001f',
    width: w,
    height: h,
    bitrate: 4_000_000,
    framerate: fps,
  });

  const off = document.createElement('canvas');
  off.width = w;
  off.height = h;
  const prevAnim = engineState.animated;
  engineState.animated = true;

  try {
    for (let i = 0; i < totalFrames; i++) {
      const tMs = (i / fps) * 1000;
      renderFrame(engineState, off, tMs, false);
      const frame = new VideoFrame(off, { timestamp: Math.round((i / fps) * 1_000_000) });
      encoder.encode(frame, { keyFrame: i % 30 === 0 });
      frame.close();
      onProgress?.(Math.round(((i + 1) / totalFrames) * 100));
      if (i % 4 === 3) await new Promise((r) => setTimeout(r, 0));
    }
    await encoder.flush();
    muxer.finalize();
    triggerDownload(new Blob([target.buffer], { type: 'video/mp4' }), `glyphforge-${engineState.renderMode}.mp4`);
  } finally {
    engineState.animated = prevAnim;
    encoder.close();
  }
}
