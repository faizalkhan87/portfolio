import { useState } from "react";
import { Palette } from "lucide-react";
import { UI_DESIGN_PRESETS } from "../data/portfolioData";

export default function UiShowcase() {
  const [presetId, setPresetId] = useState(UI_DESIGN_PRESETS[0].id);
  const current = UI_DESIGN_PRESETS.find((p) => p.id === presetId) || UI_DESIGN_PRESETS[0];

  return (
    <section id="ui-lab" className="section-block">
      <div className="section-head">
        <div>
          <p className="eyebrow">UI &amp; MOTION LAB // 04</p>
          <h2 className="section-title">Interactive Design Architectures</h2>
        </div>
        <div className="filter-pills" role="tablist" aria-label="Preview design presets">
          {UI_DESIGN_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={presetId === p.id}
              className={`filter-pill ${presetId === p.id ? "is-active" : ""}`}
              onClick={() => setPresetId(p.id)}
            >
              {p.name}
            </button>
          ))}
        </div>
      </div>

      <div
        className="bento-card ui-preview-shell"
        style={{
          "--preview-accent": current.accent,
          "--preview-bg": current.bg,
          "--preview-surface": current.surface,
        }}
      >
        <div className="ui-preview-copy">
          <div className="pill-badge">
            <Palette size={14} />
            <span>{current.badge}</span>
          </div>
          <h3>{current.name}</h3>
          <p className="muted-copy">{current.description}</p>
          <div className="skill-chips">
            {current.tokens.map((tk) => (
              <span key={tk} className="tech-chip mono-chip">
                {tk}
              </span>
            ))}
          </div>
        </div>

        <div className="ui-mini-stage" aria-hidden="true">
          <div className="mini-topbar">
            <span className="mini-dot" />
            <span className="mini-bar" />
            <span className="mini-pill" />
          </div>
          <div className="mini-bento">
            <div className="mini-card tall">
              <span className="mini-tag" />
              <div className="mini-orb" />
            </div>
            <div className="mini-card" />
            <div className="mini-card accent" />
          </div>
        </div>
      </div>
    </section>
  );
}
