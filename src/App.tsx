import React, { useEffect, useState } from 'react';
import { RotateCcw, RotateCw, X } from 'lucide-react';
import { CanvasViewport } from './components/CanvasViewport';
import { FlowWorkspace } from './components/FlowWorkspace';
import { PropertiesPanel } from './components/PropertiesPanel';
import { StylesSidebar } from './components/StylesSidebar';
import { TopBar } from './components/TopBar';
import {
  createDefaultSampleCanvas,
  engineState,
  initDevice,
  notifyEngine,
  readRecipeFromUrl,
  subscribeDevice,
  updateEngine,
} from './engine/store';
import { LeftSubTab, WorkspaceMode } from './engine/types';

export const App: React.FC = () => {
  const [workspace, setWorkspace] = useState<WorkspaceMode>('studio');
  const [subTab, setSubTab] = useState<LeftSubTab>('explore');
  const [zoom, setZoom] = useState(1);
  const [compareActive, setCompareActive] = useState(false);
  const [cropOpen, setCropOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [device, setDevice] = useState<'phone' | 'tablet' | 'desktop'>('desktop');

  useEffect(() => {
    initDevice();
    const unsub = subscribeDevice((d) => setDevice(d));
    return unsub;
  }, []);

  useEffect(() => {
    if (!engineState.source) {
      const sample = createDefaultSampleCanvas();
      engineState.source = sample;
      engineState.sourceType = 'image';
      engineState.sourceW = sample.width;
      engineState.sourceH = sample.height;
      engineState.originalSourceW = sample.width;
      engineState.originalSourceH = sample.height;
      notifyEngine();
    }

    // Apply recipe from URL if present
    const recipe = readRecipeFromUrl();
    if (recipe) {
      const { source, sourceType, sourceName, sourceW, sourceH, originalSourceW, originalSourceH } = engineState;
      Object.assign(engineState, recipe, {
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
  }, []);

  // ... rest of the component

  const rotateSource = (dir: 1 | -1) => {
    const src = engineState.source;
    if (!src) return;
    const w = engineState.sourceW;
    const h = engineState.sourceH;
    const off = document.createElement('canvas');
    off.width = h;
    off.height = w;
    const ctx = off.getContext('2d');
    if (!ctx) return;
    ctx.translate(h / 2, w / 2);
    ctx.rotate((dir * Math.PI) / 2);
    ctx.drawImage(src, -w / 2, -h / 2, w, h);
    engineState.source = off;
    engineState.sourceW = h;
    engineState.sourceH = w;
    engineState.originalSourceW = h;
    engineState.originalSourceH = w;
    notifyEngine();
  };

  return (
    <div className="app-shell">
      <TopBar
        workspace={workspace}
        onWorkspaceChange={setWorkspace}
        zoom={zoom}
        onZoomOut={() => setZoom((z) => Math.max(0.25, +(z - 0.15).toFixed(2)))}
        onZoomReset={() => setZoom(1)}
        onZoomIn={() => setZoom((z) => Math.min(3, +(z + 0.15).toFixed(2)))}
        compareActive={compareActive}
        onToggleCompare={() => setCompareActive((c) => !c)}
        onOpenCrop={() => setCropOpen(true)}
        onOpenRecipes={() => {
          setWorkspace('studio');
          setSubTab('recipes');
        }}
        onOpenHelp={() => setHelpOpen(true)}
        device={device}
      />

      <div className="workspace-body">
        <StylesSidebar
          workspace={workspace}
          subTab={subTab}
          onSubTabChange={setSubTab}
        />

        {workspace === 'studio' ? (
          <>
            <CanvasViewport zoom={zoom} compareActive={compareActive} device={device} />
            <PropertiesPanel />
          </>
        ) : (
          <FlowWorkspace />
        )}
      </div>

      {cropOpen && (
        <div className="modal-backdrop" onClick={() => setCropOpen(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="export-title">
              <span>Crop &amp; Rotate</span>
              <button type="button" className="icon-btn" onClick={() => setCropOpen(false)}>
                <X size={15} />
              </button>
            </div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
              <button type="button" className="pill-btn" onClick={() => rotateSource(-1)}>
                <RotateCcw size={14} />
                <span>Rotate 90° CCW</span>
              </button>
              <button type="button" className="pill-btn" onClick={() => rotateSource(1)}>
                <RotateCw size={14} />
                <span>Rotate 90° CW</span>
              </button>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
              <button type="button" className="pill-btn" onClick={() => setCropOpen(false)}>
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {helpOpen && (
        <div className="modal-backdrop" onClick={() => setHelpOpen(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="export-title">
              <span>GlyphForge Studio</span>
              <button type="button" className="icon-btn" onClick={() => setHelpOpen(false)}>
                <X size={15} />
              </button>
            </div>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.55, marginTop: 0 }}>
              Independent open-source ASCII, Dither, WebGL2 Shader, and Node-based Flow studio.
              Drag and drop any image or video onto the canvas, explore 105 rendering styles across 10 categories, stack Post FX, save Recipes, and export to PNG, JPG, TXT, HTML, SVG, JSON, Markdown, or MP4.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
