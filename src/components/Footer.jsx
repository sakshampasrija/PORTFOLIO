import React from 'react';
import { portfolioData } from '../data/portfolioData';

export function Footer() {
  const { personal } = portfolioData;

  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer" style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', padding: '36px 24px', maxWidth: '1240px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
      <a className="brand" href="#home" onClick={scrollToTop}>
        <span className="brand-mark">{personal.initials}</span>
        <span className="brand-name">
          {personal.name}
          <span>AI · Business · Finance</span>
        </span>
      </a>

      <div className="rf-mono" style={{ fontSize: '12px', color: '#888' }}>
        Building at the intersection of AI, Business &amp; Finance. © {new Date().getFullYear()} {personal.name.toUpperCase()}
      </div>

      <a
        className="back-to-top"
        href="#home"
        onClick={scrollToTop}
        aria-label="Back to top"
        title="Back to top"
        style={{ width: 'auto', padding: '0 14px', height: '36px', fontSize: '12px', fontFamily: 'JetBrains Mono, monospace', textDecoration: 'none' }}
      >
        ↑ Top
      </a>
    </footer>
  );
}
