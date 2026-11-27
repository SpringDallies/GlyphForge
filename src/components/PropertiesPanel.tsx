import React, { useState } from 'react';
import {
  ChevronRight,
  Droplet,
  Layers,
  Play,
  Sparkles,
  SquareDashed,
  Sun,
} from 'lucide-react';
import {
  ALL_STYLE_TILES,
  BLEND_MODES,
  CHAR_SETS,
  DITHER_ALGOS,
  DITHER_PALETTES,
  POSTFX_EFFECTS,
  SHADER_FX_SPECS,
} from '../engine/catalog';
import {
  applyTileToState,
  updateEngine,
  updateParam,
  updatePostFx,
  useEngineSelector,
} from '../engine/store';
import { RightRailGroup } from '../engine/types';

export const PropertiesPanel: React.FC = () => {
  const [group, setGroup] = useState<RightRailGroup>('style');
  const [collapsed, setCollapsed] = useState(false);

  const s = useEngineSelector((st) => st);
  const sfxSpec = SHADER_FX_SPECS[s.renderMode];
  const activeTile = ALL_STYLE_TILES.find((t) => t.mode === s.renderMode);

  const railItems: { id: RightRailGroup; label: string; icon: React.ReactNode }[] = [
    { id: 'style', label: 'Characters', icon: <span style={{ fontSize: 12, fontWeight: 600 }}>Aa</span> },
    { id: 'animation', label: 'Animation', icon: <Play size={14} /> },
    { id: 'lights', label: 'Lights', icon: <Sun size={14} /> },
    { id: 'color', label: 'Color', icon: <Droplet size={14} /> },
    { id: 'postfx', label: 'Post FX', icon: <Sparkles size={14} /> },
    { id: 'mask', label: 'Mask', icon: <SquareDashed size={14} /> },
    { id: 'depth', label: 'Depth', icon: <Layers size={14} /> },
  ];

  const SliderRow = (
    label: string,
    val: number,
    min: number,
    max: number,
    step: number,
    onChange: (v: number) => void,
    suffix = '',
  ) => {
    const pct = Math.max(0, Math.min(100, ((val - min) / Math.max(0.0001, max - min)) * 100));
    return (
      <div className="control-row">
        <div className="control-top">
          <span>{label}</span>
          <span className="control-val">
            {Number.isInteger(step) ? Math.round(val) : val.toFixed(2)}
            {suffix}
          </span>
        </div>
        <input
          type="range"
          className="thin-slider"
          min={min}
          max={max}
          step={step}
          value={val}
          style={{
            background: `linear-gradient(to right, #ffffff ${pct}%, #262626 ${pct}%)`,
          }}
          onChange={(e) => onChange(parseFloat(e.target.value))}
        />
      </div>
    );
  };

  const ToggleRow = (label: string, on: boolean, onToggle: (next: boolean) => void) => (
    <div className="control-row-inline">
      <span style={{ color: '#b0b0b0', fontSize: 11.5 }}>{label}</span>
      <button
        type="button"
        className={`switch-btn ${on ? 'on' : ''}`}
        aria-pressed={on}
        onClick={() => onToggle(!on)}
      />
    </div>
  );

  return (
    <div className="right-dock">
      <div className="icon-rail">
        {railItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`rail-btn ${group === item.id && !collapsed ? 'active' : ''}`}
            title={item.label}
            aria-label={item.label}
            onClick={() => {
              if (group === item.id && !collapsed) setCollapsed(true);
              else {
                setGroup(item.id);
                setCollapsed(false);
              }
            }}
          >
            {item.icon}
          </button>
        ))}
      </div>

      <aside className={`props-panel ${collapsed ? 'collapsed' : ''}`}>
        <div className="props-header">
          <span className="props-group-tag">
            / {group === 'style' ? 'CHARACTERS' : group.toUpperCase()}
          </span>
          <select
            aria-label="Style selector"
            value={s.renderMode}
            onChange={(e) => {
              const found = ALL_STYLE_TILES.find((t) => t.mode === e.target.value);
              if (found) applyTileToState(found);
            }}
            style={{ flex: 1, minWidth: 0 }}
          >
            {ALL_STYLE_TILES.map((t) => (
              <option key={t.id ?? t.mode} value={t.mode}>
                {t.label}
              </option>
            ))}
          </select>
          <button
            type="button"
            className="icon-btn"
            aria-label="Collapse properties"
            onClick={() => setCollapsed(true)}
          >
            <ChevronRight size={14} />
          </button>
        </div>

        <div className="props-scroll">
          {group === 'style' && (
            <>
              <div className="panel-section">
                <h3>/ BACKDROP</h3>
                <div className="control-row-inline">
                  <span style={{ color: '#b0b0b0', fontSize: 11.5 }}>Mode</span>
                  <select
                    value={s.bgMode}
                    onChange={(e) => updateEngine({ bgMode: e.target.value as 'blur' | 'solid' | 'none' })}
                  >
                    <option value="blur">Blurred Image</option>
                    <option value="solid">Solid Color</option>
                    <option value="none">None</option>
                  </select>
                </div>
                {s.bgMode === 'solid' && (
                  <div className="control-row-inline">
                    <span style={{ color: '#b0b0b0', fontSize: 11.5 }}>Color</span>
                    <input
                      type="color"
                      value={s.bgSolidColor}
                      onChange={(e) => updateEngine({ bgSolidColor: e.target.value })}
                    />
                  </div>
                )}
                {s.bgMode === 'blur' &&
                  SliderRow('Softness', s.bgBlur, 0, 40, 1, (v) => updateEngine({ bgBlur: v }), 'px')}
                {SliderRow('Opacity', s.bgOpacity, 0, 100, 1, (v) => updateEngine({ bgOpacity: v }), '%')}
              </div>

              {s.renderMode === 'dither' ? (
                <div className="panel-section">
                  <h3>/ DITHER</h3>
                  <div className="control-row">
                    <div className="control-top">
                      <span>Algorithm</span>
                    </div>
                    <select
                      value={s.ditherAlgo}
                      onChange={(e) => updateEngine({ ditherAlgo: e.target.value })}
                    >
                      {DITHER_ALGOS.map((grp) => (
                        <optgroup key={grp.group} label={grp.group}>
                          {grp.items.map((it) => (
                            <option key={it.id} value={it.id}>
                              {it.label}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                  </div>
                  <div className="control-row">
                    <div className="control-top">
                      <span>Palette</span>
                    </div>
                    <select
                      value={s.ditherPalette}
                      onChange={(e) => updateEngine({ ditherPalette: e.target.value })}
                    >
                      {DITHER_PALETTES.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  {SliderRow('Pixel Size', s.ditherScale, 1, 12, 1, (v) => updateEngine({ ditherScale: v }))}
                  {SliderRow('Contrast', s.ditherContrast, 50, 250, 1, (v) => updateEngine({ ditherContrast: v }), '%')}
                </div>
              ) : sfxSpec ? (
                <div className="panel-section">
                  <h3>/ {sfxSpec.label.toUpperCase()}</h3>
                  {sfxSpec.params.map((p) => {
                    const key = `sfx_${s.renderMode}_${p.k}`;
                    const cur = Number(s.params[key] ?? p.def);
                    return (
                      <React.Fragment key={key}>
                        {SliderRow(p.label, cur, p.min, p.max, p.step, (v) => updateParam(key, v))}
                      </React.Fragment>
                    );
                  })}
                </div>
              ) : (
                <div className="panel-section">
                  {SliderRow('Cell Size', s.fontSize, 4, 64, 1, (v) => updateEngine({ fontSize: v }))}
                  {s.renderMode === '3d' ? (
                    <>
                      {SliderRow('H. Spacing', Number(s.params.shape3dHSpacing ?? 100), 50, 150, 1, (v) => updateParam('shape3dHSpacing', v), '%')}
                      {SliderRow('V. Spacing', Number(s.params.shape3dVSpacing ?? 100), 50, 150, 1, (v) => updateParam('shape3dVSpacing', v), '%')}
                      {SliderRow('Top Shade', Number(s.params.shape3dTopShade ?? 1.35), 0.5, 2, 0.05, (v) => updateParam('shape3dTopShade', v))}
                      {SliderRow('Light Side', Number(s.params.shape3dLightShade ?? 1.0), 0.2, 1.5, 0.05, (v) => updateParam('shape3dLightShade', v))}
                      {SliderRow('Dark Side', Number(s.params.shape3dDarkShade ?? 0.55), 0.1, 1.2, 0.05, (v) => updateParam('shape3dDarkShade', v))}
                      {SliderRow('Outline', Number(s.params.shape3dOutline ?? 0), 0, 5, 1, (v) => updateParam('shape3dOutline', v))}
                    </>
                  ) : (
                    <>
                      <div className="control-row-inline">
                        <span style={{ color: '#b0b0b0', fontSize: 11.5 }}>Character Set</span>
                        <select
                          value={s.charSet}
                          onChange={(e) => updateEngine({ charSet: e.target.value })}
                        >
                          {CHAR_SETS.map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.label}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="control-row-inline">
                        <span style={{ color: '#b0b0b0', fontSize: 11.5 }}>Blend Mode</span>
                        <select
                          value={s.blendMode}
                          onChange={(e) => updateEngine({ blendMode: e.target.value })}
                        >
                          {BLEND_MODES.map((m) => (
                            <option key={m} value={m}>
                              {m}
                            </option>
                          ))}
                        </select>
                      </div>
                      {SliderRow('Char Opacity', s.charOpacity, 0, 100, 1, (v) => updateEngine({ charOpacity: v }), '%')}
                      {ToggleRow('Invert Mapping', s.invert, (v) => updateEngine({ invert: v }))}
                      {ToggleRow('Dot Grid Overlay', s.dotGridOverlay, (v) => updateEngine({ dotGridOverlay: v }))}
                    </>
                  )}
                </div>
              )}

              <div className="panel-section">
                <h3>/ INTENSITY</h3>
                {SliderRow('Coverage', s.coverage, 0, 100, 1, (v) => updateEngine({ coverage: v }), '%')}
                {SliderRow('Brightness', s.brightness, -100, 100, 1, (v) => updateEngine({ brightness: v }))}
                {SliderRow('Contrast', s.contrast, -100, 200, 1, (v) => updateEngine({ contrast: v }))}
              </div>
            </>
          )}

          {group === 'color' && (
            <div className="panel-section">
              <h3>/ COLOR &amp; TONAL</h3>
              {SliderRow('Brightness', s.brightness, -100, 100, 1, (v) => updateEngine({ brightness: v }))}
              {SliderRow('Contrast', s.contrast, -100, 200, 1, (v) => updateEngine({ contrast: v }))}
              {SliderRow('Saturation', s.saturation, 0, 200, 1, (v) => updateEngine({ saturation: v }), '%')}
              {SliderRow('Grayscale', s.grayscale, 0, 100, 1, (v) => updateEngine({ grayscale: v }), '%')}
              {ToggleRow('Invert Image', s.invertImage, (v) => updateEngine({ invertImage: v }))}
            </div>
          )}

          {group === 'postfx' && (
            <div>
              {POSTFX_EFFECTS.map((fx) => {
                const fxState = s.pfx[fx.key] ?? {};
                const enabled = Boolean(fxState.enabled);
                return (
                  <div className="panel-section" key={fx.key}>
                    {ToggleRow(fx.label, enabled, (v) => updatePostFx(fx.key, 'enabled', v))}
                    {enabled &&
                      fx.controls.map((ctrl) => {
                        if (ctrl.kind === 'select' && ctrl.options) {
                          return (
                            <div className="control-row-inline" key={ctrl.prop}>
                              <span style={{ color: '#b0b0b0' }}>{ctrl.label}</span>
                              <select
                                value={String(fxState[ctrl.prop] ?? ctrl.options[0].value)}
                                onChange={(e) => updatePostFx(fx.key, ctrl.prop, e.target.value)}
                              >
                                {ctrl.options.map((opt) => (
                                  <option key={String(opt.value)} value={opt.value}>
                                    {opt.label}
                                  </option>
                                ))}
                              </select>
                            </div>
                          );
                        }
                        if (ctrl.kind === 'color') {
                          return (
                            <div className="control-row-inline" key={ctrl.prop}>
                              <span style={{ color: '#b0b0b0' }}>{ctrl.label}</span>
                              <input
                                type="color"
                                value={String(fxState[ctrl.prop] ?? '#000000')}
                                onChange={(e) => updatePostFx(fx.key, ctrl.prop, e.target.value)}
                              />
                            </div>
                          );
                        }
                        const val = Number(fxState[ctrl.prop] ?? ctrl.min ?? 0);
                        return (
                          <React.Fragment key={ctrl.prop}>
                            {SliderRow(
                              ctrl.label,
                              val,
                              ctrl.min ?? 0,
                              ctrl.max ?? 100,
                              ctrl.step ?? 1,
                              (v) => updatePostFx(fx.key, ctrl.prop, v),
                            )}
                          </React.Fragment>
                        );
                      })}
                  </div>
                );
              })}
            </div>
          )}

          {group === 'animation' && (
            <div className="panel-section">
              <h3>/ ANIMATION</h3>
              {ToggleRow('Animate Playback', s.animated, (v) => updateEngine({ animated: v }))}
              {SliderRow('Speed', s.animSpeed, 0.1, 4, 0.1, (v) => updateEngine({ animSpeed: v }), 'x')}
              {SliderRow('Amount', s.animAmount, 0, 100, 1, (v) => updateEngine({ animAmount: v }), '%')}
            </div>
          )}

          {group === 'lights' && (
            <div className="panel-section">
              <h3>/ LIGHTS</h3>
              {ToggleRow('Enable Light', s.lightEnabled, (v) => updateEngine({ lightEnabled: v }))}
              {SliderRow('Angle', s.lightAngle, 0, 360, 1, (v) => updateEngine({ lightAngle: v }), '°')}
              {SliderRow('Intensity', s.lightIntensity, 0, 100, 1, (v) => updateEngine({ lightIntensity: v }), '%')}
            </div>
          )}

          {group === 'depth' && (
            <div className="panel-section">
              <h3>/ DEPTH</h3>
              {ToggleRow('Enable Depth', s.depthEnabled, (v) => updateEngine({ depthEnabled: v }))}
              {SliderRow('Parallax', s.depthParallax, 0, 100, 1, (v) => updateEngine({ depthParallax: v }), '%')}
              {SliderRow('Fog', s.depthFog, 0, 100, 1, (v) => updateEngine({ depthFog: v }), '%')}
            </div>
          )}

          {group === 'mask' && (
            <div className="panel-section">
              <h3>/ MASK</h3>
              {ToggleRow('Enable Mask', s.maskEnabled, (v) => updateEngine({ maskEnabled: v }))}
              {SliderRow('Feather', s.maskFeather, 0, 100, 1, (v) => updateEngine({ maskFeather: v }), '%')}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};
