import { useState } from "react";
import { ArrowUpRight, CheckCircle2, ExternalLink, X } from "lucide-react";
import { PROJECTS } from "../data/portfolioData";

const CATEGORIES = ["All", "Enterprise & Docker", "AI & ML", "Full-Stack & UI"];

export default function ProjectsShowcase() {
  const [category, setCategory] = useState("All");
  const [activeProject, setActiveProject] = useState(null);

  const visible = category === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === category);

  return (
    <section id="projects" className="section-block">
      <div className="section-head">
        <div>
          <p className="eyebrow">SELECTED WORK // 03</p>
          <h2 className="section-title">Featured Systems &amp; Architecture</h2>
        </div>
        <div className="filter-pills" role="tablist" aria-label="Filter projects by category">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={category === cat}
              className={`filter-pill ${category === cat ? "is-active" : ""}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="projects-bento-grid">
        {visible.map((proj) => (
          <article
            key={proj.id}
            className={`bento-card project-card ${proj.featured ? "is-featured" : ""}`}
            style={{ "--card-accent": proj.accent }}
          >
            <div className="project-card-top">
              <span className="eyebrow">{proj.eyebrow}</span>
              <span className="status-chip">{proj.status}</span>
            </div>
            <h3>{proj.title}</h3>
            <p className="project-tagline">{proj.tagline}</p>
            <p className="muted-copy">{proj.summary}</p>
            <div className="skill-chips">
              {proj.stack.map((tag) => (
                <span key={tag} className="tech-chip">
                  {tag}
                </span>
              ))}
            </div>
            <div className="project-card-foot">
              <button
                type="button"
                className="ghost-btn"
                onClick={() => setActiveProject(proj)}
              >
                <span>Architecture Details</span>
                <ArrowUpRight size={15} />
              </button>
              <a href={proj.repoUrl} target="_blank" rel="noreferrer" className="inline-link">
                <span>GitHub</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </article>
        ))}
      </div>

      {activeProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={(ev) => {
            if (ev.target === ev.currentTarget) setActiveProject(null);
          }}
        >
          <div className="bento-card modal-panel">
            <div className="modal-head">
              <div>
                <p className="eyebrow">{activeProject.eyebrow}</p>
                <h3 id="project-modal-title">{activeProject.title}</h3>
              </div>
              <button
                type="button"
                className="icon-btn"
                aria-label="Close project details"
                onClick={() => setActiveProject(null)}
              >
                <X size={18} />
              </button>
            </div>
            <p className="muted-copy">{activeProject.summary}</p>
            <ul className="highlight-list">
              {activeProject.highlights.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={16} className="accent-icon" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="skill-chips">
              {activeProject.stack.map((tag) => (
                <span key={tag} className="tech-chip">
                  {tag}
                </span>
              ))}
            </div>
            <div className="modal-foot">
              <a href={activeProject.repoUrl} target="_blank" rel="noreferrer" className="primary-btn">
                <span>View on GitHub</span>
                <ExternalLink size={16} />
              </a>
              <button type="button" className="ghost-btn" onClick={() => setActiveProject(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
