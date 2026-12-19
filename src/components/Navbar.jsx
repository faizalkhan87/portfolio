import { useEffect, useState } from "react";
import { Github, Linkedin, Menu, X, ArrowUpRight } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

const LINKS = [
  { id: "home", label: "Overview" },
  { id: "skills", label: "Stack" },
  { id: "projects", label: "Projects" },
  { id: "ui-lab", label: "UI Lab" },
  { id: "connect", label: "Connect" },
];

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = window.IntersectionObserver
      ? new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) setActive(entry.target.id);
            });
          },
          { rootMargin: "-35% 0px -50% 0px" }
        )
      : null;

    LINKS.forEach(({ id }) => {
      const target = document.getElementById(id);
      if (target && observer) observer.observe(target);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer?.disconnect();
    };
  }, []);

  const jumpTo = (id) => {
    setMenuOpen(false);
    setActive(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className={`bento-nav ${scrolled ? "is-scrolled" : ""}`}>
      <div className="nav-inner">
        <a
          href="#home"
          className="brand-pill"
          onClick={(ev) => {
            ev.preventDefault();
            jumpTo("home");
          }}
        >
          <span className="brand-dot" aria-hidden="true" />
          <strong>Faizal Khan</strong>
          <span>FK // AI &amp; Stack</span>
        </a>

        <nav className="nav-links" aria-label="Primary sections">
          {LINKS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link ${active === item.id ? "is-active" : ""}`}
              onClick={(ev) => {
                ev.preventDefault();
                jumpTo(item.id);
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a href={PROFILE.github} target="_blank" rel="noreferrer" className="icon-btn" aria-label="GitHub profile">
            <Github size={18} />
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="icon-btn" aria-label="LinkedIn profile">
            <Linkedin size={18} />
          </a>
          <button type="button" className="cta-pill" onClick={() => jumpTo("connect")}>
            <span>Let&apos;s Connect</span>
            <ArrowUpRight size={16} />
          </button>
          <button
            type="button"
            className="icon-btn mobile-toggle"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-drawer">
          {LINKS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`drawer-link ${active === item.id ? "is-active" : ""}`}
              onClick={(ev) => {
                ev.preventDefault();
                jumpTo(item.id);
              }}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
