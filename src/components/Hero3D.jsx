import React, { useRef, useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { HeroCharacter } from './HeroCharacter';

export function Hero3D({ onSelectProject }) {
  const { personal, projects } = portfolioData;
  const sectionRef = useRef(null);
  const [currentWorkIndex, setCurrentWorkIndex] = useState(0);

  const currentProject = projects[currentWorkIndex] || projects[0];

  const handleNextProject = () => {
    setCurrentWorkIndex((prev) => (prev + 1) % projects.length);
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="hero-redesign"
      aria-label="Saksham Pasrija introduction"
    >
      {/* Layer 0: Near-black background + subtle vignette & noise */}
      <div className="hero-bg-layer" aria-hidden="true" />

      <div className="hero-shell">
        {/* Main 12-Column Grid */}
        <div className="hero-grid-12">
          {/* LEFT (Cols 1-7 on Desktop/Tablet; display:contents on Mobile for exact visual ordering) */}
          <div className="hero-left-col">
            {/* 1. Status Pill */}
            <div className="hero-status-pill">
              <span className="hero-status-dot" aria-hidden="true" />
              <span className="hero-status-text">
                Currently: <b>BBA in AI &amp; Business Strategy</b> · Open to roles
              </span>
            </div>

            {/* 2-5. Eyebrow, Name, Description, CTAs */}
            <div className="hero-copy-stack">
              <span className="hero-eyebrow">AI · BUSINESS · FINANCE</span>

              <h1 className="hero-display-name">{personal.name}</h1>

              <p className="hero-desc">
                {personal.headline} Turning practical business challenges into intelligent digital systems.
              </p>

              <div className="hero-cta-row">
                <a
                  id="flythrough-go"
                  href="#projects"
                  className="hero-cta-btn hero-cta-primary"
                >
                  Explore Work ↓
                </a>
                <a
                  href="#about"
                  className="hero-cta-btn hero-cta-secondary"
                >
                  Enter Full Portfolio ↓
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT (Cols 8-12 on Desktop/Tablet; Order 2 on Mobile right below Status Pill) */}
          <HeroCharacter sectionRef={sectionRef} />
        </div>

        {/* Bottom Project Ticker Bar (Full width, normal document flow, 32px top margin) */}
        <div className="hero-ticker-bar" aria-label="Featured project switcher">
          <button
            type="button"
            className="hero-ticker-project"
            onClick={() => onSelectProject(currentProject)}
            title="Click to inspect full project architecture"
          >
            <span className="hero-ticker-num">{`00${currentWorkIndex + 1}`}</span>
            <span className="hero-ticker-meta">
              <span className="hero-ticker-title">{currentProject.title}</span>
              <span className="hero-ticker-cat">{currentProject.category}</span>
            </span>
          </button>

          <div className="hero-ticker-actions">
            <span className="hero-ticker-count">
              {`${currentWorkIndex + 1} of ${projects.length} works`}
            </span>
            <button
              id="flythrough-home"
              type="button"
              className="hero-ticker-btn"
              onClick={handleNextProject}
            >
              ↺ Next project
            </button>
            <a href="#projects" className="hero-ticker-btn hero-ticker-link">
              View in Portfolio ↓
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
