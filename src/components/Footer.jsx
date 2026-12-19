import { ArrowUp, Github, Linkedin } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

export default function Footer() {
  return (
    <footer className="bento-footer">
      <div className="footer-inner">
        <div>
          <strong>Faizal Khan</strong>
          <p className="muted-copy">© {new Date().getFullYear()} Faizal Khan · Spatial Bento Portfolio (Vite + React + Three.js)</p>
        </div>
        <div className="footer-actions">
          <a href={PROFILE.github} target="_blank" rel="noreferrer" className="icon-btn" aria-label="Footer GitHub link">
            <Github size={18} />
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="icon-btn" aria-label="Footer LinkedIn link">
            <Linkedin size={18} />
          </a>
          <button
            type="button"
            className="ghost-btn"
            onClick={() => document.getElementById("home")?.scrollIntoView({ behavior: "smooth" })}
          >
            <ArrowUp size={15} />
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
