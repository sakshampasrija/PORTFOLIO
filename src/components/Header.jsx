import React, { useState } from 'react';
import { Sun, Moon, ArrowDown, Menu, X, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function Header({ theme, toggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { personal } = portfolioData;

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Work', href: '#projects' },
    { label: 'Toolkit', href: '#skills' },
    { label: 'Certifications', href: '#certifications' },
    { label: 'Profiles', href: '#profiles' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="site-header">
      <a className="skip-link" href="#main">Skip to content</a>
      <nav className="nav-shell" aria-label="Main navigation">
        <a className="brand" href="#home" aria-label={`${personal.name}, home`}>
          <span className="brand-mark">{personal.initials}</span>
          <span className="brand-name">
            {personal.name}
            <span>AI · Business · Finance</span>
          </span>
        </a>

        <div id="mobile-navigation" className={`nav-links ${mobileOpen ? 'open' : ''}`}>
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <button
            className="theme-toggle"
            type="button"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            onClick={toggleTheme}
          >
            {theme === 'dark' ? (
              <Sun size={17} strokeWidth={1.8} />
            ) : (
              <Moon size={17} strokeWidth={1.8} />
            )}
          </button>

          <a
            className="nav-resume"
            href={`mailto:${personal.email}?subject=Resume%20Request%20-%20Saksham%20Pasrija`}
            title="Request / Download Resume"
          >
            <span>Resume</span>
            <ArrowDown size={14} strokeWidth={1.8} />
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
    </header>
  );
}
