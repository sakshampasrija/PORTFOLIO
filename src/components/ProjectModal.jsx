import React, { useEffect } from 'react';
import { ArrowLeft, ArrowUpRight, ExternalLink, ShieldCheck, CheckCircle2, Layers, Database, Cpu } from 'lucide-react';
import { GithubIcon } from './Icons';

export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <div
      className="pp-root"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pp-modal-title"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        overflowY: 'auto',
        background: 'var(--bg, #000)'
      }}
    >
      {/* Top Bar Navigation */}
      <div className="pp-topbar">
        <div className="pp-topbar-inner">
          <button className="pp-back" type="button" onClick={onClose}>
            <ArrowLeft size={16} />
            <span className="pp-back-text">Back to Work</span>
            <span className="pp-kbd">ESC</span>
          </button>

          <div className="pp-topbar-title">
            <span className="pp-topbar-crumb">Projects</span>
            <span className="pp-topbar-slash">/</span>
            <span className="pp-topbar-name">{project.title}</span>
          </div>

          <div className="pp-topbar-actions">
            {project.repoUrl && (
              <a
                className="pp-action-link"
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
              >
                <GithubIcon size={15} />
                <span>Source Code</span>
                <ArrowUpRight size={13} />
              </a>
            )}
            {project.liveUrl && (
              <a
                className="pp-action-link pp-action-primary"
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
              >
                <ExternalLink size={15} />
                <span>Live Demo</span>
                <ArrowUpRight size={13} />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Main Modal Container */}
      <div className="pp-container">
        {/* Hero Info */}
        <div className="pp-hero">
          <div className="pp-hero-content">
            <div className="pp-badges">
              <span className="pp-badge pp-badge-tier">{project.tier}</span>
              <span className="pp-badge pp-badge-score">{project.score}</span>
              <span className="pp-badge pp-badge-diff">{project.status}</span>
              {project.categories?.map((cat) => (
                <span key={cat} className="pp-badge pp-badge-cat">{cat}</span>
              ))}
            </div>

            <h1 id="pp-modal-title" className="pp-title">{project.title}</h1>
            <p className="pp-tagline">{project.tagline}</p>

            <div className="pp-hero-buttons">
              <a
                className="pp-hero-btn pp-hero-btn-primary"
                href={project.liveUrl || project.repoUrl}
                target="_blank"
                rel="noreferrer"
              >
                <ExternalLink size={16} />
                <span>Launch Live Deployment</span>
              </a>
              <a
                className="pp-hero-btn pp-hero-btn-secondary"
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
              >
                <GithubIcon size={16} />
                <span>Explore Repository</span>
              </a>
            </div>
          </div>

          {/* Interactive Mock Preview Card */}
          <div className="pp-hero-visual">
            <div className="pp-mockup-frame">
              <div className="pp-mockup-bar">
                <div className="pp-mockup-dots">
                  <span className="pp-dot pp-dot-red" />
                  <span className="pp-dot pp-dot-yellow" />
                  <span className="pp-dot pp-dot-green" />
                </div>
                <span className="pp-mockup-label">{project.preview.brand}</span>
              </div>

              <div className="pp-mockup-body" style={{ padding: '24px', background: '#0a0d0f' }}>
                <div style={{ color: '#ff4c24', fontSize: '13px', fontWeight: 'bold', marginBottom: '8px', letterSpacing: '0.06em' }}>
                  {project.preview.headline}
                </div>

                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px' }}>
                  {project.preview.chips?.map((chip) => (
                    <span
                      key={chip}
                      style={{
                        background: 'rgba(255, 76, 36, 0.12)',
                        border: '1px solid rgba(255, 76, 36, 0.3)',
                        borderRadius: '20px',
                        padding: '4px 12px',
                        fontSize: '11px',
                        color: '#ff7043'
                      }}
                    >
                      {chip}
                    </span>
                  ))}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
                  {project.preview.rows?.map((row, i) => (
                    <div
                      key={i}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        padding: '8px 12px',
                        background: 'rgba(255, 255, 255, 0.03)',
                        borderRadius: '6px',
                        fontSize: '13px',
                        color: '#ccc'
                      }}
                    >
                      <span className="rf-mono" style={{ color: '#ff4c24', fontSize: '11px' }}>
                        0{i + 1}
                      </span>
                      <span>{row}</span>
                    </div>
                  ))}
                </div>

                {project.preview.stats && (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', paddingTop: '16px', borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
                    {project.preview.stats.map((st, i) => (
                      <div key={i} style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#fff' }}>{st.value}</div>
                        <div style={{ fontSize: '11px', color: '#888' }}>{st.label}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div className="pp-mockup-caption">Verified System Architecture &amp; Live Tracking</div>
            </div>
          </div>
        </div>

        {/* Technical Architecture Section */}
        <section className="pp-showcase-section">
          <div className="pp-section-header">
            <span className="rf-mono pp-section-sub">SYSTEM DESIGN &amp; ENGINEERING</span>
            <h2 className="pp-section-title">Technical Architecture</h2>
            <p className="pp-card-eyebrow">
              Comprehensive architectural components, operational decisions, and system design.
            </p>
          </div>

          <div className="pp-arch-grid">
            <div className="pp-arch-card">
              <div className="pp-arch-card-top">
                <div className="pp-arch-icon-box">
                  <Layers size={22} color="#ff4c24" />
                </div>
                <span className="pp-arch-layer-tag">PRESENTATION</span>
              </div>
              <div className="pp-arch-card-body">
                <div className="pp-arch-layer-name">Frontend Architecture</div>
                <p className="pp-arch-desc">{project.technology.frontend}</p>
              </div>
            </div>

            <div className="pp-arch-card">
              <div className="pp-arch-card-top">
                <div className="pp-arch-icon-box">
                  <Cpu size={22} color="#ff4c24" />
                </div>
                <span className="pp-arch-layer-tag">WORKFLOW ENGINE</span>
              </div>
              <div className="pp-arch-card-body">
                <div className="pp-arch-layer-name">Backend &amp; Logic</div>
                <p className="pp-arch-desc">{project.technology.backend}</p>
              </div>
            </div>

            <div className="pp-arch-card">
              <div className="pp-arch-card-top">
                <div className="pp-arch-icon-box">
                  <Database size={22} color="#ff4c24" />
                </div>
                <span className="pp-arch-layer-tag">PERSISTENCE</span>
              </div>
              <div className="pp-arch-card-body">
                <div className="pp-arch-layer-name">Data &amp; State Layer</div>
                <p className="pp-arch-desc">{project.technology.database}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Editorial Details & Key Features */}
        <div className="pp-editorial-layout">
          <div className="pp-editorial-col-left">
            <div className="pp-card-block">
              <div className="pp-card-head">
                <span className="pp-card-eyebrow">OVERVIEW</span>
                <h3 className="pp-card-title">Executive Summary</h3>
              </div>
              <p className="pp-prose-large">{project.overview}</p>
            </div>

            <div className="pp-card-block" style={{ marginTop: '24px' }}>
              <div className="pp-card-head">
                <span className="pp-card-eyebrow">CHALLENGE</span>
                <h3 className="pp-card-title">Operational Friction</h3>
              </div>
              <p className="pp-prose-large">{project.problem}</p>
            </div>
          </div>

          <div className="pp-editorial-col-right">
            <div className="pp-card-block">
              <div className="pp-card-head">
                <span className="pp-card-eyebrow">CAPABILITIES</span>
                <h3 className="pp-card-title">Key Workflows</h3>
              </div>
              <ul className="pp-features-grid">
                {project.features.map((feature, i) => (
                  <li key={i} className="pp-feature-item">
                    <CheckCircle2 size={16} className="pp-feature-icon" color="#ff4c24" />
                    <span className="pp-feature-label">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pp-card-block" style={{ marginTop: '24px', borderLeft: '3px solid #ff4c24' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#ff4c24', marginBottom: '8px' }}>
                <ShieldCheck size={18} />
                <b style={{ fontSize: '14px' }}>Business Value Delivered</b>
              </div>
              <p className="pp-note-text" style={{ fontSize: '14px', lineHeight: '1.6', color: '#ccc' }}>
                {project.businessValue}
              </p>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="pp-footer-nav">
          <button className="pp-back pp-back-lg" type="button" onClick={onClose}>
            <ArrowLeft size={16} />
            <span>Return to Portfolio Grid</span>
          </button>

          <div className="pp-footer-links">
            <a
              className="pp-action-link"
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
            >
              <GithubIcon size={16} />
              <span>GitHub</span>
            </a>
            <a
              className="pp-action-link pp-action-primary"
              href={project.liveUrl || project.repoUrl}
              target="_blank"
              rel="noreferrer"
            >
              <ExternalLink size={16} />
              <span>Project Demo</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
