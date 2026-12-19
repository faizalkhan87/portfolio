import "./styles/bento.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SkillsMatrix from "./components/SkillsMatrix";
import ProjectsShowcase from "./components/ProjectsShowcase";
import UiShowcase from "./components/UiShowcase";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="portfolio-shell">
      <Navbar />
      <main className="portfolio-main">
        <Hero />
        <SkillsMatrix />
        <ProjectsShowcase />
        <UiShowcase />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
