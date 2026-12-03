import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import portfolio from "./data/portfolio";
import useTheme from "./hooks/useTheme";
import { initSmoothScroll } from "./lib/scroll";
import ScrollProgress from "./components/ScrollProgress";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [theme, toggleTheme] = useTheme();

  useEffect(() => {
    document.title = `${portfolio.name} — ${portfolio.role}`;
    // Smooth scroll dimatikan bila pengguna memilih "reduce motion"
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    return initSmoothScroll();
  }, []);

  return (
    // reducedMotion="user": semua animasi framer-motion otomatis dikurangi sesuai pengaturan OS
    <MotionConfig reducedMotion="user">
      <div className="bg-grid" aria-hidden="true" />
      <div className="bg-blob b1" aria-hidden="true" />
      <div className="bg-blob b2" aria-hidden="true" />

      <ScrollProgress />
      <Navbar brand={portfolio.brand} theme={theme} onToggleTheme={toggleTheme} />

      <main>
        <Hero data={portfolio} />
        <About data={portfolio} />
        <Experience items={portfolio.experience} />
        <Education items={portfolio.education} />
        <Skills items={portfolio.skills} />
        <Projects featured={portfolio.featured} github={portfolio.github} />
        <Certifications items={portfolio.certifications} />
        <Contact data={portfolio} />
      </main>

      <Footer text={portfolio.footer} />
    </MotionConfig>
  );
}
