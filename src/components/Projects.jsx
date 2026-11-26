import React, { useState, useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function Projects({ onSelectProject }) {
  const { projects } = portfolioData;
  const [filter, setFilter] = useState('all');
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [badgeVisible, setBadgeVisible] = useState(false);
  const listRef = useRef(null);

  const displayedProjects = filter === 'featured'
    ? projects.slice(0, 4)
    : projects;

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      <div id="archive" style={{ position: 'relative', top: '-100px' }} />
      <section className="rf-rows" id="projects" aria-labelledby="projects-t" style={{ '--c': '#ff4c24' }}>
        <header className="rf-rows-head">
          <h2 id="projects-t">
            All work<sup>({`0${projects.length}`})</sup>
          </h2>

          <div className="rf-tabs" role="tablist" aria-label="Project filter">
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'all'}
              className={`rf-tab ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All work <sup>({`0${projects.length}`})</sup>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'featured'}
              className={`rf-tab ${filter === 'featured' ? 'active' : ''}`}
              onClick={() => setFilter('featured')}
            >
              Featured <sup>(04)</sup>
            </button>
          </div>
        </header>

        <ul
          ref={listRef}
          className="rf-list"
          onMouseEnter={() => setBadgeVisible(true)}
          onMouseLeave={() => setBadgeVisible(false)}
        >
          {displayedProjects.map((project, idx) => (
            <li key={project.id}>
              <button
                className="rf-row"
                type="button"
                onClick={() => onSelectProject(project)}
              >
                <span className="rf-row-i">{`0${idx + 1}`}</span>
                <span
                  className="rf-row-t"
                  style={{ fontSize: 'max(20px, min(4.8vw, 48px))' }}
                >
                  {project.title}
                </span>
                <span className="rf-row-c">{project.category}</span>
                <ArrowUpRight className="rf-row-a" size={22} />
              </button>
            </li>
          ))}
        </ul>

        {/* Floating Rotating Magnetic Badge */}
        <div
          className={`rf-float ${badgeVisible ? 'on' : ''}`}
          aria-hidden="true"
          style={{
            position: 'fixed',
            left: `${mousePos.x}px`,
            top: `${mousePos.y}px`,
            opacity: badgeVisible ? 1 : 0,
            pointerEvents: 'none',
            zIndex: 90,
            background: 'transparent',
            boxShadow: 'none',
            aspectRatio: 'auto',
            width: '120px',
            height: '120px',
            transition: 'opacity 0.25s, transform 0.1s ease-out',
            transform: 'translate(-50%, -50%)'
          }}
        >
          <svg className="rf-badge" viewBox="0 0 120 120" style={{ margin: 0, inset: 0, width: '100%', height: '100%' }}>
            <circle cx="60" cy="60" r="34" />
            <defs>
              <path
                id="rf-circ"
                d="M60,60 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0"
              />
            </defs>
            <text>
              <textPath href="#rf-circ">EXPLORE • EXPLORE • EXPLORE • </textPath>
            </text>
            <text className="mid" x="60" y="64" textAnchor="middle">
              VIEW
            </text>
          </svg>
        </div>
      </section>
    </>
  );
}
