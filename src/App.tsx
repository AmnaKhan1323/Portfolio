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
