import { BrowserRouter } from "react-router-dom";

import {
  About,
  Contact,
  Experience,
  Hero,
  Navbar,
  Tech,
  Works,
  Achievements,
  CreatorOrbit,
  StarsCanvas,
  Footer,
} from "./components";
import { useEffect } from "react";
import { config } from "./constants/config";
import { ScrollProgress } from "./components/Reveal";

/** Soft violet glow that follows the cursor (desktop, fine pointers only). */
const CursorGlow = () => {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const el = document.getElementById("cursor-glow");
    if (!el) return;
    let raf = 0;
    const move = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.transform = `translate(${e.clientX - 260}px, ${e.clientY - 260}px)`;
        el.style.opacity = "1";
      });
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => { window.removeEventListener("mousemove", move); cancelAnimationFrame(raf); };
  }, []);
  return <div id="cursor-glow" aria-hidden />;
};

const App = () => {
  useEffect(() => {
    if (document.title !== config.html.title) {
      document.title = config.html.title;
    }
  }, []);

  return (
    <BrowserRouter>
      <div className="bg-primary relative z-0">
        <ScrollProgress />
        <CursorGlow />
        <div className="bg-hero-pattern bg-cover bg-center bg-no-repeat">
          <Navbar />
          <Hero />
        </div>
        <CreatorOrbit />
        <About />
        <div className="relative">
          <div className="css-particles" />
          <Experience />
        </div>
        <Tech />
        <div className="relative">
          <div className="css-particles css-particles-purple" />
          <Works />
        </div>
        <Achievements />
        <div className="relative z-0">
          <Contact />
          <StarsCanvas />
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
