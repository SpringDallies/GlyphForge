import React from 'react';
import {
  ZoomOut,
  ZoomIn,
  Crop,
  Columns2,
  Type,
  Undo2,
  Redo2,
  Layers,
  HelpCircle,
  Crown,
  User,
  Menu,
  Sparkles,
} from 'lucide-react';
import { WorkspaceMode, DeviceType } from '../engine/types';
import { canRedo, canUndo, redoEngine, undoEngine, useEngineSelector } from '../engine/store';

interface TopBarProps {
  workspace: WorkspaceMode;
  onWorkspaceChange: (w: WorkspaceMode) => void;
  zoom: number;
  onZoomOut: () => void;
  onZoomReset: () => void;
  onZoomIn: () => void;
  compareActive: boolean;
  onToggleCompare: () => void;
  onOpenCrop: () => void;
  onOpenRecipes: () => void;
  onOpenHelp: () => void;
  device: DeviceType;
}

export const TopBar: React.FC<TopBarProps> = ({
  workspace,
  onWorkspaceChange,
  zoom,
  onZoomOut,
  onZoomReset,
  onZoomIn,
  compareActive,
  onToggleCompare,
  onOpenCrop,
  onOpenRecipes,
  onOpenHelp,
  device,
}) => {
  const textEnabled = useEngineSelector((s) => s.textEnabled);
  const undoOk = canUndo();
  const redoOk = canRedo();

  return (
    <header className="topbar" data-device={device}>
      <div className="topbar-left">
        <div className="brand">
          <Sparkles size={15} />
          <span>GlyphForge</span>
        </div>
        <div className="segmented" role="tablist" aria-label="Workspace">
          <button
            type="button"
            role="tab"
            aria-selected={workspace === 'studio'}
            className={workspace === 'studio' ? 'active' : ''}
            onClick={() => onWorkspaceChange('studio')}
          >
            Studio
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={workspace === 'flow'}
            className={workspace === 'flow' ? 'active' : ''}
            onClick={() => onWorkspaceChange('flow')}
          >
            Flow
          </button>
        </div>
      </div>

      <div className="topbar-center">
        <button type="button" className="icon-btn" title="Zoom out" aria-label="Zoom out" onClick={onZoomOut}>
          <ZoomOut size={14} />
        </button>
        <button type="button" className="icon-btn" onClick={onZoomReset} style={{ fontVariantNumeric: 'tabular-nums' }}>
          {Math.round(zoom * 100)}%
        </button>
        <button type="button" className="icon-btn" title="Zoom in" aria-label="Zoom in" onClick={onZoomIn}>
          <ZoomIn size={14} />
        </button>

        {workspace === 'studio' && (
          <>
            <button type="button" className="icon-btn" title="Crop & Rotate" aria-label="Crop" onClick={onOpenCrop}>
              <Crop size={14} />
            </button>
            <button
              type="button"
              className={`icon-btn ${compareActive ? 'active' : ''}`}
              title="Compare before and after"
              aria-label="Compare before and after"
              onClick={onToggleCompare}
            >
              <Columns2 size={14} />
            </button>
            <button
              type="button"
              className={`icon-btn ${textEnabled ? 'active' : ''}`}
              title="Add text"
              aria-label="Add text"
              onClick={() => {
                import('../engine/store').then(({ updateEngine, engineState }) => {
                  updateEngine({ textEnabled: !engineState.textEnabled }, true);
                });
              }}
            >
              <Type size={14} />
            </button>
          </>
        )}

        <button type="button" className="icon-btn" title="Undo" aria-label="Undo" disabled={!undoOk} onClick={undoEngine}>
          <Undo2 size={14} />
        </button>
        <button type="button" className="icon-btn" title="Redo" aria-label="Redo" disabled={!redoOk} onClick={redoEngine}>
          <Redo2 size={14} />
        </button>

        {workspace === 'studio' && (
          <button type="button" className="icon-btn" title="Recipes" aria-label="Recipes" onClick={onOpenRecipes}>
            <Layers size={14} />
          </button>
        )}
      </div>

      <div className="topbar-right">
        <button type="button" className="pro-btn" onClick={onOpenHelp}>
          <Crown size={12} />
          <span>Go Pro</span>
        </button>
        <button type="button" className="pill-btn" onClick={onOpenHelp}>
          <HelpCircle size={13} />
          <span>Help</span>
        </button>
        <button type="button" className="pill-btn" onClick={onOpenHelp}>
          <User size={13} />
          <span>Sign in</span>
        </button>
        <button type="button" className="icon-btn" aria-label="Menu" onClick={onOpenHelp}>
          <Menu size={16} />
        </button>
      </div>
    </header>
  );
};
