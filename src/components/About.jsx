import React from 'react';
import { MapPin, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { portfolioData } from '../data/portfolioData';

export function About() {
  const { personal, projects } = portfolioData;

  return (
    <section className="ab" id="about" aria-labelledby="about-t">
      <div className="rf-mono ab-top">
        <span>[ ABOUT ]</span>
        <span>{personal.name.toUpperCase()} · {personal.location.toUpperCase()}</span>
      </div>

      <div className="ab-grid">
        <div className="ab-photo-wrap">
          <div className="ab-photo-glow" aria-hidden="true" />
          <figure className="ab-photo" style={{ opacity: 1, transform: 'translateY(0)' }}>
            <img
              alt={personal.name}
              width="1000"
              height="1333"
              loading="lazy"
              decoding="async"
              src="/assets/saksham.jpg"
              className="ab-photo-img"
            />
            <span className="ab-photo-tint" aria-hidden="true" />
            <span className="ab-photo-grad" aria-hidden="true" />
            <span className="ab-live rf-mono">
              <i aria-hidden="true" /> OPEN TO ROLES
            </span>
            <figcaption className="ab-cap rf-mono">
              <b>{personal.name.toUpperCase()}</b>
              <span>
                <MapPin size={12} aria-hidden="true" /> KARNAL, IN
              </span>
            </figcaption>
          </figure>
        </div>

        <div className="ab-body">
          <p className="rf-mono ab-kicker" style={{ opacity: 1, transform: 'translateY(0)' }}>
            AI AUTOMATION · BUSINESS &amp; FINANCE
          </p>
          <h2 id="about-t" className="ab-name" style={{ opacity: 1, transform: 'translateY(0)' }}>
            Saksham<br />Pasrija
          </h2>
          <p className="ab-lead" style={{ opacity: 1, transform: 'translateY(0)' }}>
            {personal.shortBio}
          </p>

          <dl className="ab-facts" style={{ opacity: 1, transform: 'translateY(0)' }}>
            <div className="ab-row">
              <dt className="rf-mono">Based in</dt>
              <dd>
                <MapPin size={16} aria-hidden="true" /> {personal.location}
              </dd>
            </div>

            <div className="ab-row">
              <dt className="rf-mono">Status</dt>
              <dd>
                <span className="ab-status">
                  <i aria-hidden="true" /> Open to roles
                </span>
                <span className="ab-chips">
                  {personal.roles.map((role) => (
                    <span key={role}>{role}</span>
                  ))}
                </span>
              </dd>
            </div>

            <div className="ab-row">
              <dt className="rf-mono">Education</dt>
              <dd>
                {personal.education.degree} <em>{personal.education.institution} · {personal.education.period}</em>
              </dd>
            </div>

            <div className="ab-row">
              <dt className="rf-mono">Focus</dt>
              <dd>{personal.focus}</dd>
            </div>

            <div className="ab-row">
              <dt className="rf-mono">Built so far</dt>
              <dd>{projects.length} projects, from solar client portals to analytics models</dd>
            </div>
          </dl>

          <div className="ab-cta" style={{ opacity: 1, transform: 'translateY(0)' }}>
            <a className="ab-btn ab-btn-solid" href="#contact">
              Let's talk <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a
              className="ab-btn"
              href={`mailto:${personal.email}?subject=Resume%20Request%20-%20Saksham%20Pasrija`}
              title="Request Résumé"
            >
              Résumé <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a
              className="ab-btn ab-btn-ico"
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <GithubIcon size={17} />
            </a>
            <a
              className="ab-btn ab-btn-ico"
              href={personal.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <LinkedinIcon size={17} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
