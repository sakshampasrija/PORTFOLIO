import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero3D } from './components/Hero3D';
import { Marquee } from './components/Marquee';
import { About } from './components/About';
import { StoryPicker } from './components/StoryPicker';
import { WarpCanvas } from './components/WarpCanvas';
import { Projects } from './components/Projects';
import { ProjectModal } from './components/ProjectModal';
import { Toolkit } from './components/Toolkit';
import { TechStack } from './components/TechStack';
import { Certifications } from './components/Certifications';
import { Profiles } from './components/Profiles';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App() {
  const [theme, setTheme] = useState('dark');
  const [activeProject, setActiveProject] = useState(null);

  // Sync theme with HTML data-theme attribute
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Track global scroll progress
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      document.documentElement.style.setProperty('--scroll-progress', `${progress.toFixed(1)}%`);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <>
      {/* Scroll Progress Bar */}
      <div className="scroll-progress" aria-hidden="true" />

      {/* Analog Film Grain Texture Overlay */}
      <div className="analog-film-grain" aria-hidden="true">
        <svg className="film-grain-svg" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
          <filter id="grain-filter">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves={3} stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#grain-filter)" />
        </svg>
      </div>

      <Header theme={theme} toggleTheme={toggleTheme} />

      <main id="main">
        <Hero3D onSelectProject={setActiveProject} />
        <Marquee />
        <About />
        <StoryPicker />
        <WarpCanvas />
        <Projects onSelectProject={setActiveProject} />
        <Toolkit />
        <TechStack />
        <Certifications />
        <Profiles />
        <Contact />
      </main>

      <Footer />

      {/* Modal View for Project Architecture */}
      {activeProject && (
        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      )}
    </>
  );
}

export default App;
