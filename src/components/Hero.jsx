import { useEffect, useState } from "react";
import { ArrowRight, Boxes, Cpu, Layers, Sparkles } from "lucide-react";
import { HERO_METRICS, PROFILE } from "../data/portfolioData";
import SpatialCanvas from "./SpatialCanvas";

const ICONS = [Cpu, Boxes, Layers];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [typed, setTyped] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const target = PROFILE.headlineRoles[roleIdx];
    const delay = deleting ? 42 : typed === target ? 1750 : 75;
    const timer = window.setTimeout(() => {
      if (!deleting && typed === target) {
        setDeleting(true);
      } else if (deleting && typed === "") {
        setDeleting(false);
        setRoleIdx((i) => (i + 1) % PROFILE.headlineRoles.length);
      } else {
        setTyped(
          deleting
            ? target.slice(0, Math.max(0, typed.length - 1))
            : target.slice(0, typed.length + 1)
        );
      }
    }, delay);
    return () => window.clearTimeout(timer);
  }, [typed, deleting, roleIdx]);

  return (
    <section id="home" className="hero-section">
      <div className="bento-hero-grid">
        <article className="bento-card hero-intro-card">
          <div className="pill-badge">
            <Sparkles size={14} />
            <span>AI · ML · DOCKER · FULL-STACK SYSTEMS</span>
          </div>
          <h1 className="hero-title">
            Hi, I&apos;m <span className="grad-text">{PROFILE.name}</span>
          </h1>
          <p className="hero-role" aria-live="polite">
            <span className="mono-prefix">&gt;_</span> {typed}
            <span className="cursor-bar" aria-hidden="true" />
          </p>
          <p className="hero-copy">{PROFILE.bio}</p>
          <div className="hero-actions">
            <button
              type="button"
              className="primary-btn"
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            >
              <span>Explore Projects</span>
              <ArrowRight size={17} />
            </button>
            <button
              type="button"
              className="ghost-btn"
              onClick={() => document.getElementById("connect")?.scrollIntoView({ behavior: "smooth" })}
            >
              <span>Get in Touch</span>
            </button>
          </div>
        </article>

        <article className="bento-card hero-3d-card">
          <div className="card-topline">
            <span className="eyebrow">SPATIAL CORE // THREE.JS</span>
            <span className="status-chip">Interactive 3D</span>
          </div>
          <SpatialCanvas />
          <p className="stage-caption">Move pointer to tilt · Orthographic WebGL architecture</p>
        </article>
      </div>

      <div className="hero-metrics-grid">
        {HERO_METRICS.map((m, idx) => {
          const Icon = ICONS[idx % ICONS.length];
          return (
            <article key={m.code} className="bento-card metric-card">
              <div className="metric-head">
                <span className="eyebrow">{m.code}</span>
                <Icon size={18} className="accent-icon" />
              </div>
              <h2>{m.title}</h2>
              <p className="metric-value">{m.value}</p>
              <p className="muted-copy">{m.detail}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
