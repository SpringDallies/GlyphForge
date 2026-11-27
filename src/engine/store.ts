import { useSyncExternalStore } from 'react';
import { createDefaultState, ALL_STYLE_TILES, CHAR_SETS } from './catalog';
import { EngineState, SavedRecipe, StyleTile } from './types';

export const engineState: EngineState = createDefaultState();

type Listener = () => void;
const listeners = new Set<Listener>();
let rafPending = 0;

export function subscribeEngine(fn: Listener): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function notifyEngine(): void {
  listeners.forEach((fn) => fn());
}

export function notifyEngineSoon(): void {
  if (rafPending) return;
  rafPending = requestAnimationFrame(() => {
    rafPending = 0;
    notifyEngine();
  });
}

// Undo / Redo snapshot stack
const undoStack: string[] = [];
const redoStack: string[] = [];

function serializeState(s: EngineState): string {
  const { source: _src, recording: _rec, ...rest } = s;
  return JSON.stringify(rest);
}

export function pushHistory(): void {
  undoStack.push(serializeState(engineState));
  if (undoStack.length > 40) undoStack.shift();
  redoStack.length = 0;
}

export function canUndo(): boolean {
  return undoStack.length > 0;
}

export function canRedo(): boolean {
  return redoStack.length > 0;
}

export function undoEngine(): void {
  const prev = undoStack.pop();
  if (!prev) return;
  redoStack.push(serializeState(engineState));
  Object.assign(engineState, JSON.parse(prev));
  notifyEngine();
}

export function redoEngine(): void {
  const next = redoStack.pop();
  if (!next) return;
  undoStack.push(serializeState(engineState));
  Object.assign(engineState, JSON.parse(next));
  notifyEngine();
}

export function applyTileToState(tile: StyleTile): void {
  pushHistory();
  engineState.renderMode = tile.mode;
  if (tile.set) {
    for (const [k, v] of Object.entries(tile.set)) {
      if (k in engineState) {
        (engineState as unknown as Record<string, unknown>)[k] = v;
      } else {
        engineState.params[k] = v as number | string | boolean;
      }
    }
  }
  notifyEngine();
}

export function updateEngine(patch: Partial<EngineState>, recordHistory = false): void {
  if (recordHistory) pushHistory();
  Object.assign(engineState, patch);
  notifyEngineSoon();
}

export function updateParam(key: string, value: number | string | boolean): void {
  engineState.params[key] = value;
  notifyEngineSoon();
}

export function updatePostFx(fxKey: string, prop: string, value: unknown): void {
  if (!engineState.pfx[fxKey]) engineState.pfx[fxKey] = {};
  engineState.pfx[fxKey][prop] = value;
  notifyEngineSoon();
}

export function resetEngine(): void {
  pushHistory();
  const def = createDefaultState();
  const { source, sourceType, sourceName, sourceW, sourceH, originalSourceW, originalSourceH } = engineState;
  Object.assign(engineState, def, {
    source,
    sourceType,
    sourceName,
    sourceW,
    sourceH,
    originalSourceW,
    originalSourceH,
  });
  notifyEngine();
}

export function shuffleStyle(): void {
  const tile = ALL_STYLE_TILES[Math.floor(Math.random() * ALL_STYLE_TILES.length)];
  applyTileToState(tile);
}

// Favorites & Recipes (localStorage)
const FAV_KEY = 'glyphforge-favorites';
const REC_KEY = 'glyphforge-recipes';

export function getFavorites(): string[] {
  try {
    return JSON.parse(localStorage.getItem(FAV_KEY) || '[]');
  } catch {
    return [];
  }
}

export function toggleFavorite(tileId: string): string[] {
  const cur = new Set(getFavorites());
  if (cur.has(tileId)) cur.delete(tileId);
  else cur.add(tileId);
  const arr = [...cur];
  try {
    localStorage.setItem(FAV_KEY, JSON.stringify(arr));
  } catch { /* ignore */ }
  notifyEngine();
  return arr;
}

export function getRecipes(): SavedRecipe[] {
  try {
    return JSON.parse(localStorage.getItem(REC_KEY) || '[]');
  } catch {
    return [];
  }
}

export function saveRecipe(name: string): SavedRecipe {
  const rec: SavedRecipe = {
    id: `rec_${Date.now()}`,
    name: name.trim() || `Recipe ${getRecipes().length + 1}`,
    createdAt: Date.now(),
    renderMode: engineState.renderMode,
    snapshot: JSON.parse(serializeState(engineState)),
  };
  const all = [rec, ...getRecipes()];
  try {
    localStorage.setItem(REC_KEY, JSON.stringify(all));
  } catch { /* ignore */ }
  notifyEngine();
  return rec;
}

export function applyRecipe(rec: SavedRecipe): void {
  pushHistory();
  const { source, sourceType, sourceName, sourceW, sourceH, originalSourceW, originalSourceH } = engineState;
  Object.assign(engineState, rec.snapshot, {
    source,
    sourceType,
    sourceName,
    sourceW,
    sourceH,
    originalSourceW,
    originalSourceH,
  });
  notifyEngine();
}

export function deleteRecipe(id: string): void {
  const all = getRecipes().filter((r) => r.id !== id);
  try {
    localStorage.setItem(REC_KEY, JSON.stringify(all));
  } catch { /* ignore */ }
  notifyEngine();
}

export function getActiveChars(s: EngineState): string {
  if (s.charSet === 'custom') return s.customChars || '@#S08Xx+=-;:. ';
  return CHAR_SETS.find((c) => c.id === s.charSet)?.chars ?? '@#S08Xx+=-;:. ';
}

export function useEngineSelector<T>(selector: (s: EngineState) => T): T {
  return useSyncExternalStore(
    subscribeEngine,
    () => selector(engineState),
    () => selector(engineState),
  );
}

/** Generate a rich default high-contrast studio sample canvas so the app renders immediately on load. */
export function createDefaultSampleCanvas(): HTMLCanvasElement {
  const w = 716;
  const h = 1024;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#06070b';
  ctx.fillRect(0, 0, w, h);

  // Luminous neon backdrop band
  const bandGrad = ctx.createLinearGradient(0, h * 0.28, w, h * 0.65);
  bandGrad.addColorStop(0, '#102a5c');
  bandGrad.addColorStop(0.5, '#2563eb');
  bandGrad.addColorStop(1, '#0ea5e9');
  ctx.fillStyle = bandGrad;
  ctx.fillRect(40, h * 0.25, w - 80, h * 0.42);

  // Iridescent orb / sculpture centerpiece
  const orb = ctx.createRadialGradient(w * 0.46, h * 0.42, 30, w * 0.5, h * 0.48, 290);
  orb.addColorStop(0, '#ffffff');
  orb.addColorStop(0.25, '#fde047');
  orb.addColorStop(0.48, '#f43f5e');
  orb.addColorStop(0.72, '#a855f7');
  orb.addColorStop(0.92, '#06b6d4');
  orb.addColorStop(1, 'rgba(6,7,11,0)');
  ctx.fillStyle = orb;
  ctx.beginPath();
  ctx.arc(w * 0.5, h * 0.48, 290, 0, Math.PI * 2);
  ctx.fill();

  // High-contrast sculptural rings & highlights
  for (let i = 0; i < 6; i++) {
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(255,255,255,0.45)' : 'rgba(0,0,0,0.55)';
    ctx.lineWidth = 6 + i * 2;
    ctx.beginPath();
    ctx.ellipse(w * 0.5, h * 0.48, 220 - i * 28, 260 - i * 32, (i * Math.PI) / 9, 0, Math.PI * 2);
    ctx.stroke();
  }

  return c;
}
