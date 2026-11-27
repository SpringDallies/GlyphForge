import React, { useEffect, useRef, useState } from 'react';
import {
  Download,
  FolderOpen,
  Lightbulb,
  Monitor,
  RefreshCw,
  Shuffle,
  Upload,
  X,
} from 'lucide-react';
import { ALL_STYLE_TILES } from '../engine/catalog';
import { exportMP4, exportRaster, exportTextFormat } from '../engine/export';
import { renderFrame } from '../engine/pipeline';
import { isTextExportableMode } from '../engine/renderers/asciiRenderer';
import {
  applyTileToState,
  buildShareUrl,
  engineState,
  notifyEngine,
  shuffleStyle,
  subscribeEngine,
  useEngineSelector,
} from '../engine/store';
import { DeviceType } from '../engine/types';

interface CanvasViewportProps {
  zoom: number;
  compareActive: boolean;
  device: DeviceType;
}

export const CanvasViewport: React.FC<CanvasViewportProps> = ({ zoom, compareActive, device }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [exportOpen, setExportOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [shareUrl, setShareUrl] = useState('');
  const [exportFormat, setExportFormat] = useState<'png' | 'jpg' | 'txt' | 'html' | 'svg' | 'json' | 'md' | 'mp4'>('png');
  const [exportScale, setExportScale] = useState<1 | 2 | 3 | 4>(2);
  const [exportMsg, setExportMsg] = useState('');
  const [splitPct, setSplitPct] = useState(50);
  const [visualize, setVisualize] = useState(false);

  const sourceW = useEngineSelector((s) => s.sourceW);
  const sourceH = useEngineSelector((s) => s.sourceH);
  const renderMode = useEngineSelector((s) => s.renderMode);
  const animated = useEngineSelector((s) => s.animated);
  const sourceType = useEngineSelector((s) => s.sourceType);
  const textMode = isTextExportableMode(renderMode);

  useEffect(() => {
    const paint = (t: number) => {
      if (!canvasRef.current || !engineState.source) return;
      renderFrame(engineState, canvasRef.current, t, false);
    };

    paint(performance.now());
    const unsub = subscribeEngine(() => paint(performance.now()));

    let raf = 0;
    const tick = (t: number) => {
      if (engineState.animated || engineState.sourceType === 'video') {
        paint(t);
        raf = requestAnimationFrame(tick);
      }
    };
    if (animated || sourceType === 'video') {
      raf = requestAnimationFrame(tick);
    }

    return () => {
      unsub();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [animated, sourceType]);

  const handleFile = (file: File) => {
    const url = URL.createObjectURL(file);
    if (file.type.startsWith('video/')) {
      const vid = document.createElement('video');
      vid.src = url;
      vid.loop = true;
      vid.muted = true;
      vid.playsInline = true;
      vid.onloadedmetadata = () => {
        const maxDim = 960;
        const scale = Math.min(1, maxDim / Math.max(vid.videoWidth, vid.videoHeight));
        engineState.source = vid;
        engineState.sourceType = 'video';
        engineState.sourceName = file.name;
        engineState.originalSourceW = vid.videoWidth;
        engineState.originalSourceH = vid.videoHeight;
        engineState.sourceW = Math.round(vid.videoWidth * scale);
        engineState.sourceH = Math.round(vid.videoHeight * scale);
        vid.play();
        notifyEngine();
      };
    } else {
      const img = new Image();
      img.onload = () => {
        const maxDim = 1024;
        const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
        engineState.source = img;
        engineState.sourceType = 'image';
        engineState.sourceName = file.name;
        engineState.originalSourceW = img.naturalWidth;
        engineState.originalSourceH = img.naturalHeight;
        engineState.sourceW = Math.round(img.naturalWidth * scale);
        engineState.sourceH = Math.round(img.naturalHeight * scale);
        notifyEngine();
      };
      img.src = url;
    }
  };

  const displayScale = zoom;

  const runExport = async () => {
    setExportMsg('');
    try {
      if (exportFormat === 'png' || exportFormat === 'jpg') {
        exportRaster(exportFormat, exportScale);
        setExportOpen(false);
      } else if (exportFormat === 'mp4') {
        setExportMsg('Encoding MP4...');
        await exportMP4(30, 3, (p) => setExportMsg(`Encoding MP4 (${p}%)...`));
        setExportMsg('');
        setExportOpen(false);
      } else {
        exportTextFormat(exportFormat);
        setExportOpen(false);
      }
    } catch (err) {
      setExportMsg(err instanceof Error ? err.message : 'Export failed');
    }
  };

  const generateShareUrl = () => {
    const { source: _src, recipeUrl: _ru, ...snapshot } = engineState;
    const url = buildShareUrl(engineState.renderMode, snapshot);
    setShareUrl(url);
    setShareOpen(true);
  };

  return (
    <main
      className="center-stage"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        const file = e.dataTransfer.files[0];
        if (file) handleFile(file);
      }}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,video/*"
        style={{ display: 'none' }}
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) handleFile(f);
        }}
      />

      <div
        className="canvas-frame"
        style={{
          height: `${Math.round(displayScale * 100)}%`,
          aspectRatio: `${sourceW} / ${sourceH}`,
          padding: visualize ? 18 : 0,
          background: visualize ? '#18181f' : 'transparent',
          borderRadius: visualize ? 12 : 0,
        }}
        onMouseMove={(e) => {
          if (!compareActive) return;
          const rect = e.currentTarget.getBoundingClientRect();
          setSplitPct(Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100)));
        }}
      >
        <canvas
          ref={canvasRef}
          style={{
            width: '100%',
            height: '100%',
          }}
        />
        {compareActive && (
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: `${splitPct}%`,
              width: 2,
              background: '#ffffff',
              boxShadow: '0 0 8px rgba(0,0,0,0.8)',
              pointerEvents: 'none',
            }}
          />
        )}
      </div>

      {exportOpen && (
        <div className="export-popover" role="dialog" aria-label="Export">
          <div className="export-title">
            <span>Export</span>
            <button type="button" className="icon-btn" onClick={() => setExportOpen(false)}>
              <X size={14} />
            </button>
          </div>

          <div className="export-sec-label">FORMAT</div>
          <div className="btn-row">
            {(['png', 'jpg', 'mp4'] as const).map((fmt) => (
              <button
                key={fmt}
                type="button"
                className={`chip-btn ${exportFormat === fmt ? 'active' : ''}`}
                onClick={() => setExportFormat(fmt)}
              >
                {fmt.toUpperCase()}
              </button>
            ))}
          </div>

          <div className="export-sec-label">AS CODE</div>
          {textMode ? (
            <div className="btn-row">
              {(['txt', 'html', 'svg', 'json', 'md'] as const).map((fmt) => (
                <button
                  key={fmt}
                  type="button"
                  className={`chip-btn ${exportFormat === fmt ? 'active' : ''}`}
                  onClick={() => setExportFormat(fmt)}
                >
                  {fmt.toUpperCase()}
                </button>
              ))}
            </div>
          ) : (
            <div style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.4 }}>
              Switch to a character style (Characters, Mixed, Braille, Block, Dots, Keycap) to export TXT, HTML, SVG, JSON, or Markdown.
            </div>
          )}

          {(exportFormat === 'png' || exportFormat === 'jpg') && (
            <>
              <div className="export-sec-label">RESOLUTION</div>
              <div className="btn-row">
                {([1, 2, 3, 4] as const).map((sc) => (
                  <button
                    key={sc}
                    type="button"
                    className={`chip-btn ${exportScale === sc ? 'active' : ''}`}
                    onClick={() => setExportScale(sc)}
                  >
                    {sc}×
                  </button>
                ))}
              </div>
              <div style={{ marginTop: 6, fontSize: 11, color: 'var(--text-secondary)', fontVariantNumeric: 'tabular-nums' }}>
                {Math.round(sourceW * exportScale)} × {Math.round(sourceH * exportScale)} px
              </div>
            </>
          )}

          {exportMsg && (
            <div style={{ marginTop: 8, fontSize: 11, color: '#f59e0b' }}>{exportMsg}</div>
          )}

          <div className="export-sec-label">SHARE LINK</div>
          <div style={{ display: 'flex', gap: 6, marginBottom: 10 }}>
            <input
              className="text-input"
              style={{ flex: 1, fontSize: 10 }}
              value={shareUrl}
              readOnly
            />
            <button
              type="button"
              className="pill-btn"
              onClick={() => {
                navigator.clipboard.writeText(shareUrl);
                setExportMsg('Link copied');
              }}
            >
              Copy
            </button>
          </div>

          <button type="button" className="export-cta" onClick={runExport}>
            Export {exportFormat.toUpperCase()}
          </button>
        </div>
      )}

      {shareOpen && (
        <div className="export-popover" role="dialog" aria-label="Share">
          <div className="export-title">
            <span>Share</span>
            <button type="button" className="icon-btn" onClick={() => setShareOpen(false)}>
              <X size={14} />
            </button>
          </div>

          <div className="export-sec-label">LINK</div>
          <div style={{ display: 'flex', gap: 6, marginBottom: 10 }}>
            <input
              className="text-input"
              style={{ flex: 1, fontSize: 10 }}
              value={shareUrl}
              readOnly
            />
            <button
              type="button"
              className="pill-btn"
              onClick={() => {
                navigator.clipboard.writeText(shareUrl);
                setExportMsg('Link copied');
              }}
            >
              Copy
            </button>
          </div>

          <button type="button" className="export-cta" onClick={() => setShareOpen(false)}>
            Done
          </button>
        </div>
      )}

      <div className="bottom-dock">
        <button type="button" className="dock-btn" onClick={() => fileInputRef.current?.click()}>
          <Upload size={14} />
          <span>Upload</span>
        </button>
        <button
          type="button"
          className="dock-btn"
          onClick={() => {
            const curated = ['characters', 'dither', 'flutedglass', 'cyanotype', 'crt', 'pixel'];
            const pick = curated[Math.floor(Math.random() * curated.length)];
            const tile = ALL_STYLE_TILES.find((t) => t.mode === pick);
            if (tile) applyTileToState(tile);
          }}
        >
          <Lightbulb size={14} />
          <span>Inspire</span>
        </button>
        <button type="button" className="dock-btn" onClick={shuffleStyle}>
          <RefreshCw size={14} />
          <span>Restyle</span>
        </button>
        <button type="button" className="dock-btn" onClick={shuffleStyle}>
          <Shuffle size={14} />
          <span>Shuffle</span>
        </button>
        <button type="button" className="dock-btn" onClick={() => fileInputRef.current?.click()}>
          <FolderOpen size={14} />
          <span>Library</span>
        </button>
        <button
          type="button"
          className="dock-btn"
          onClick={() => setVisualize((v) => !v)}
        >
          <Monitor size={14} />
          <span>Visualize</span>
        </button>
        <button
          type="button"
          className="dock-btn primary"
          onClick={() => setExportOpen((o) => !o)}
        >
          <Download size={14} />
          <span>Export</span>
        </button>
        <button
          type="button"
          className="dock-btn"
          onClick={generateShareUrl}
        >
          <Shuffle size={14} />
          <span>Share</span>
        </button>
      </div>
    </main>
  );
};
