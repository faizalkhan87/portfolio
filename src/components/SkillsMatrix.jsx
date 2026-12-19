import { useState } from "react";
import { SKILLS_PILLARS } from "../data/portfolioData";

const FILTERS = [
  { id: "all", label: "All Capabilities" },
  ...SKILLS_PILLARS.map((p) => ({ id: p.id, label: p.label })),
];

export default function SkillsMatrix() {
  const [selected, setSelected] = useState("all");
  const visible = selected === "all" ? SKILLS_PILLARS : SKILLS_PILLARS.filter((p) => p.id === selected);

  return (
    <section id="skills" className="section-block">
      <div className="section-head">
        <div>
          <p className="eyebrow">TECHNICAL MATRIX // 02</p>
          <h2 className="section-title">Engineering Stack &amp; Domains</h2>
        </div>
        <div className="filter-pills" role="tablist" aria-label="Filter skill categories">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={selected === f.id}
              className={`filter-pill ${selected === f.id ? "is-active" : ""}`}
              onClick={() => setSelected(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className={`skills-bento-grid ${visible.length === 1 ? "single-focus" : ""}`}>
        {visible.map((pillar) => (
          <article key={pillar.id} className="bento-card skill-pillar-card">
            <p className="eyebrow">{pillar.eyebrow}</p>
            <h3>{pillar.label}</h3>
            <p className="muted-copy">{pillar.summary}</p>
            <div className="skill-chips">
              {pillar.items.map((tech) => (
                <span key={tech} className="tech-chip">
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
