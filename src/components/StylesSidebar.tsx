import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Heart, Lock, Maximize2, Minimize2, Plus, Search, Trash2 } from 'lucide-react';
import { ALL_STYLE_TILES, STYLE_CATEGORIES } from '../engine/catalog';
import {
  applyRecipe,
  applyTileToState,
  deleteRecipe,
  getFavorites,
  getRecipes,
  saveRecipe,
  toggleFavorite,
  useEngineSelector,
} from '../engine/store';
import { FlowLeftTab, LeftModeTab, LeftSubTab, StyleTile, WorkspaceMode } from '../engine/types';

interface StylesSidebarProps {
  workspace: WorkspaceMode;
  subTab: LeftSubTab;
  onSubTabChange: (t: LeftSubTab) => void;
  onAddFlowStyle?: (tile: StyleTile) => void;
}

const FREE_MODES = new Set([
  'characters',
  'mixed',
  'block-chars',
  'dots',
  'braille',
  'dither',
  'pixel',
  'mosaic',
  'lego',
  '3d',
  'cross',
  'diamond',
  'lines',
  'diagonal',
  'disco',
]);

function thumbBackground(mode: string): string {
  const map: Record<string, string> = {
    'block-chars': 'linear-gradient(135deg, #2a1b3d 0%, #6b3fa0 45%, #f472b6 100%)',
    crosshatch: 'repeating-linear-gradient(45deg, #1f2430 0 3px, #475569 3px 5px)',
    emboss: 'linear-gradient(145deg, #d4d4d8 0%, #71717a 55%, #27272a 100%)',
    cyanotype: 'linear-gradient(135deg, #071936 0%, #173f73 55%, #dce6f2 100%)',
    anodized: 'linear-gradient(135deg, #1d1b4b 0%, #4338ca 50%, #ec4899 100%)',
    oilpool: 'linear-gradient(135deg, #0f172a 0%, #0891b2 45%, #a855f7 80%, #f59e0b 100%)',
    hexhalftone: 'radial-gradient(circle, #a1a1aa 20%, #18181b 65%)',
    characters: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #38bdf8 100%)',
    pixel: 'linear-gradient(135deg, #3b0764 0%, #db2777 50%, #facc15 100%)',
    '3d': 'linear-gradient(135deg, #090d16 0%, #1d4e68 60%, #fb923c 100%)',
    dither: 'repeating-conic-gradient(#111 0% 25%, #e5e5e5 0% 50%) 50% / 6px 6px',
  };
  return map[mode] ?? 'radial-gradient(circle at 35% 30%, #2d2d38, #0e0e12)';
}

export const StylesSidebar: React.FC<StylesSidebarProps> = ({
  workspace,
  subTab,
  onSubTabChange,
  onAddFlowStyle,
}) => {
  const [collapsed, setCollapsed] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [studioTab, setStudioTab] = useState<LeftModeTab>('realtime');
  const [flowTab, setFlowTab] = useState<FlowLeftTab>('styles');
  const [query, setQuery] = useState('');
  const [recipeName, setRecipeName] = useState('');

  const activeMode = useEngineSelector((s) => s.renderMode);
  const favorites = getFavorites();
  const recipes = getRecipes();

  const filteredTiles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_STYLE_TILES.filter((t) => {
      if (subTab === 'favorites') {
        const key = t.id ?? t.mode;
        if (!favorites.includes(key)) return false;
      }
      if (!q) return true;
      return (
        t.label.toLowerCase().includes(q) ||
        t.mode.toLowerCase().includes(q) ||
        t.tags.some((tag) => tag.includes(q))
      );
    });
  }, [query, subTab, favorites]);

  const suggestedTop = ['block-chars', 'crosshatch', 'emboss']
    .map((m) => ALL_STYLE_TILES.find((t) => t.mode === m))
    .filter((t): t is StyleTile => Boolean(t));
  const featuredTile = ALL_STYLE_TILES.find((t) => t.mode === 'cyanotype');
  const suggestedBottom = ['anodized', 'oilpool', 'hexhalftone']
    .map((m) => ALL_STYLE_TILES.find((t) => t.mode === m))
    .filter((t): t is StyleTile => Boolean(t));

  if (collapsed) {
    return (
      <div style={{ borderRight: '1px solid var(--border)', background: 'var(--bg-panel)', padding: '10px 6px' }}>
        <button type="button" className="icon-btn" title="Expand styles" onClick={() => setCollapsed(false)}>
          <ChevronRight size={15} />
        </button>
      </div>
    );
  }

  const renderTile = (t: StyleTile) => {
    const key = t.id ?? t.mode;
    const isActive = activeMode === t.mode && !t.id;
    const isFav = favorites.includes(key);
    const isPro = !FREE_MODES.has(t.mode);
    return (
      <div
        key={key}
        className={`style-tile ${isActive ? 'active' : ''}`}
        onClick={() => {
          if (workspace === 'flow' && onAddFlowStyle) onAddFlowStyle(t);
          else applyTileToState(t);
        }}
      >
        <div className="tile-thumb" style={{ background: thumbBackground(t.mode) }}>
          {isPro && (
            <span className="pro-badge">
              <Lock size={8} />
              PRO
            </span>
          )}
          <button
            type="button"
            className={`tile-fav ${isFav ? 'is-fav' : ''}`}
            aria-label={`Favorite ${t.label}`}
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorite(key);
            }}
          >
            <Heart size={10} fill={isFav ? 'currentColor' : 'none'} />
          </button>
        </div>
        <span className="tile-label">{t.label}</span>
      </div>
    );
  };

  return (
    <aside className={`styles-sidebar ${expanded ? 'expanded' : ''}`}>
      <div className="sidebar-header">
        <span>Styles</span>
        <div style={{ display: 'flex', gap: 2 }}>
          <button
            type="button"
            className="icon-btn"
            aria-label="Expand styles panel"
            onClick={() => setExpanded((e) => !e)}
          >
            {expanded ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
          </button>
          <button
            type="button"
            className="icon-btn"
            aria-label="Collapse styles"
            onClick={() => setCollapsed(true)}
          >
            <ChevronLeft size={14} />
          </button>
        </div>
      </div>

      <div className="mode-tabs" role="tablist">
        {workspace === 'studio' ? (
          <>
            <button
              type="button"
              role="tab"
              className={studioTab === 'realtime' ? 'active' : ''}
              onClick={() => setStudioTab('realtime')}
            >
              Realtime
            </button>
            <button
              type="button"
              role="tab"
              className={studioTab === 'generative' ? 'active' : ''}
              onClick={() => setStudioTab('generative')}
            >
              Generative
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              role="tab"
              className={flowTab === 'styles' ? 'active' : ''}
              onClick={() => setFlowTab('styles')}
            >
              Styles
            </button>
            <button
              type="button"
              role="tab"
              className={flowTab === 'effects' ? 'active' : ''}
              onClick={() => setFlowTab('effects')}
            >
              Effects
            </button>
          </>
        )}
      </div>

      <div className="search-box">
        <Search size={12} />
        <input
          type="text"
          placeholder="Search name or tag"
          aria-label="Search styles"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="sub-tabs" role="tablist">
        <button
          type="button"
          role="tab"
          className={subTab === 'explore' ? 'active' : ''}
          onClick={() => onSubTabChange('explore')}
        >
          Explore
        </button>
        <button
          type="button"
          role="tab"
          className={subTab === 'favorites' ? 'active' : ''}
          onClick={() => onSubTabChange('favorites')}
        >
          Favorites
        </button>
        <button
          type="button"
          role="tab"
          className={subTab === 'recipes' ? 'active' : ''}
          onClick={() => onSubTabChange('recipes')}
        >
          Recipes
        </button>
      </div>

      <div className="styles-scroll">
        {subTab === 'recipes' ? (
          <div>
            <div style={{ display: 'flex', gap: 6, marginBottom: 12 }}>
              <input
                className="text-input"
                style={{ flex: 1 }}
                placeholder="Recipe name..."
                value={recipeName}
                onChange={(e) => setRecipeName(e.target.value)}
              />
              <button
                type="button"
                className="pill-btn"
                onClick={() => {
                  saveRecipe(recipeName);
                  setRecipeName('');
                }}
              >
                <Plus size={12} />
                Save
              </button>
            </div>
            {recipes.map((r) => (
              <div
                key={r.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '8px 10px',
                  border: '1px solid var(--border)',
                  borderRadius: 5,
                  marginBottom: 6,
                  background: 'var(--bg-surface)',
                  cursor: 'pointer',
                }}
                onClick={() => applyRecipe(r)}
              >
                <div>
                  <div style={{ fontWeight: 500 }}>{r.name}</div>
                  <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{r.renderMode}</div>
                </div>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteRecipe(r.id);
                  }}
                >
                  <Trash2 size={12} />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <>
            {subTab === 'explore' && !query && (
              <div>
                <div className="cat-heading">SUGGESTED FOR THIS IMAGE</div>
                <div className="tile-grid">{suggestedTop.map(renderTile)}</div>

                {featuredTile && (
                  <div
                    className="featured-card"
                    onClick={() => applyTileToState(featuredTile)}
                  >
                    <div className="featured-thumb">
                      <span className="pro-badge">
                        <Lock size={8} />
                        PRO
                      </span>
                      <span className="new-week-badge">New this week</span>
                    </div>
                    <div style={{ marginTop: 6, fontSize: 11.5, fontWeight: 500, color: '#e5e5e5' }}>
                      {featuredTile.label}
                    </div>
                    <div style={{ fontSize: 10, color: '#666666', marginTop: 1 }}>
                      Retro · Mono
                    </div>
                  </div>
                )}

                <div className="tile-grid">{suggestedBottom.map(renderTile)}</div>
              </div>
            )}

            {STYLE_CATEGORIES.map((cat) => {
              const tiles = filteredTiles.filter((t) => t.category === cat.id);
              if (tiles.length === 0) return null;
              return (
                <div key={cat.id}>
                  <div className="cat-heading">{cat.label}</div>
                  <div className="tile-grid">{tiles.map(renderTile)}</div>
                </div>
              );
            })}
          </>
        )}
      </div>
    </aside>
  );
};
