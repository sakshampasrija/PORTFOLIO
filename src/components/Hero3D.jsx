import React, { useEffect, useRef, useState } from 'react';
import { portfolioData } from '../data/portfolioData';

export function Hero3D({ onSelectProject }) {
  const { personal, projects } = portfolioData;
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const sigRef = useRef(null);
  const [currentWorkIndex, setCurrentWorkIndex] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Particle Stars
    const stars = Array.from({ length: 180 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.2,
      vy: -0.1 - Math.random() * 0.2,
      size: Math.random() * 2 + 0.5,
      alpha: Math.random() * 0.6 + 0.2,
      color: Math.random() > 0.8 ? '#ff4c24' : '#e4e7e4'
    }));

    // Floating 3D Matrix Blocks representing "SP" / Portrait silhouette
    const blocks = [];
    const gridSize = 22;
    const cols = 28;
    const rows = 36;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        // Draw head and shoulders silhouette shape
        const dx = c - cols / 2;
        const dy = r - rows * 0.42;
        const dist = Math.sqrt(dx * dx * 1.3 + dy * dy);
        const inHead = dist < 7;
        const inTorso = r > rows * 0.52 && Math.abs(dx) < (r - rows * 0.5) * 0.9 + 4;
        
        if (inHead || inTorso) {
          blocks.push({
            origX: (c - cols / 2) * gridSize,
            origY: (r - rows / 2) * gridSize,
            origZ: (Math.random() - 0.5) * 40,
            color: Math.random() > 0.75 ? '#ff4c24' : (Math.random() > 0.5 ? '#2af598' : '#e0e7ee'),
            intensity: Math.random() * 0.7 + 0.3,
            size: gridSize * 0.82
          });
        }
      }
    }

    let mouseX = 0;
    let mouseY = 0;
    let targetRotX = 0;
    let targetRotY = 0;
    let rotX = 0;
    let rotY = 0;

    const handleMouseMove = (e) => {
      mouseX = (e.clientX / width - 0.5) * 2;
      mouseY = (e.clientY / height - 0.5) * 2;
      targetRotY = mouseX * 0.35;
      targetRotX = -mouseY * 0.35;
    };
    window.addEventListener('mousemove', handleMouseMove);

    let startTime = performance.now();

    const render = (time) => {
      const elapsed = (time - startTime) * 0.001;
      rotX += (targetRotX - rotX) * 0.05;
      rotY += (targetRotY - rotY) * 0.05;

      ctx.clearRect(0, 0, width, height);

      // Render drifting stars
      stars.forEach((s) => {
        s.x += s.vx;
        s.y += s.vy;
        if (s.y < 0) s.y = height;
        if (s.x < 0) s.x = width;
        if (s.x > width) s.x = 0;

        ctx.fillStyle = s.color;
        ctx.globalAlpha = s.alpha * (0.7 + 0.3 * Math.sin(elapsed * 2 + s.x));
        ctx.fillRect(s.x, s.y, s.size, s.size);
      });

      // Render 3D matrix blocks
      const fov = 450;
      const centerX = width * 0.52;
      const centerY = height * 0.46;

      blocks.forEach((b, i) => {
        // Rotate around Y and X
        const cosY = Math.cos(rotY);
        const sinY = Math.sin(rotY);
        const cosX = Math.cos(rotX);
        const sinX = Math.sin(rotX);

        // Apply idle wobble
        const wobble = Math.sin(elapsed * 1.8 + i * 0.08) * 4;
        let x = b.origX;
        let y = b.origY + wobble;
        let z = b.origZ;

        // Y rotation
        let x1 = x * cosY + z * sinY;
        let z1 = -x * sinY + z * cosY;

        // X rotation
        let y2 = y * cosX - z1 * sinX;
        let z2 = y * sinX + z1 * cosX + 380;

        if (z2 > 10) {
          const scale = fov / z2;
          const px = centerX + x1 * scale;
          const py = centerY + y2 * scale;
          const pSize = Math.max(1, b.size * scale);

          ctx.globalAlpha = Math.min(1, Math.max(0.1, (fov / z2) * b.intensity));
          ctx.fillStyle = b.color;
          ctx.fillRect(px - pSize / 2, py - pSize / 2, pSize, pSize);
        }
      });

      ctx.globalAlpha = 1.0;
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    // Trigger signature draw animation
    const sigTimer = setTimeout(() => {
      if (sigRef.current) {
        sigRef.current.classList.add('draw');
      }
    }, 400);

    return () => {
      cancelAnimationFrame(animId);
      clearTimeout(sigTimer);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const currentProject = projects[currentWorkIndex] || projects[0];

  const handleNextProject = () => {
    setCurrentWorkIndex((prev) => (prev + 1) % projects.length);
  };

  return (
    <section id="home" ref={containerRef} className="flythrough-hero" aria-label="Saksham Pasrija 3D fly-through introduction">
      <canvas ref={canvasRef} className="flythrough-canvas" />

      {/* Futuristic Handwritten Signature SVG Vector */}
      <svg
        ref={sigRef}
        className="flythrough-sig draw"
        viewBox="0 0 1000 650"
        preserveAspectRatio="none"
        style={{ opacity: 1 }}
      >
        <path
          pathLength="1"
          d="M273 190 C277 250 275 330 270 380 C268 440 266 520 267 545"
          style={{ transitionDelay: '0s' }}
        />
        <path
          pathLength="1"
          d="M0 495 C100 440 200 395 273 361 C340 330 400 305 470 285 C560 262 650 225 723 208"
          style={{ transitionDelay: '0.3s' }}
        />
        <path
          pathLength="1"
          d="M545 218 C520 195 560 170 600 178 C640 186 648 215 652 225 C662 262 676 318 692 336 C714 350 725 322 765 262 C800 212 826 192 850 188 C880 184 905 205 915 200 L955 142"
          style={{ transitionDelay: '0.7s' }}
        />
      </svg>

      {/* Top Status Bar */}
      <div className="flythrough-top">
        <div className="flythrough-logo" />
        <div>
          <b>Currently:</b> BBA in AI &amp; Business Strategy
        </div>
        <div>
          <b>Based in:</b> {personal.location} · Open to roles
        </div>
        <div className="flythrough-nav">
          <a href="#about">About</a>
          <a href="#skills">Toolkit</a>
          <a href="#projects">Work</a>
          <a href="#certifications">Certifications</a>
          <a href="#contact">Contact</a>
          <a
            href={`mailto:${personal.email}?subject=Resume%20Request%20-%20Saksham%20Pasrija`}
            className="flythrough-nav-resume"
          >
            Resume ↗
          </a>
        </div>
      </div>

      {/* Bio Paragraph */}
      <p className="flythrough-bio" style={{ opacity: 1 }}>
        {personal.headline} Turning practical business challenges into intelligent digital systems. Scroll or explore below.
      </p>

      {/* Action Buttons */}
      <div className="flythrough-actions">
        <a
          id="flythrough-go"
          href="#projects"
          className="flythrough-pill flythrough-pill-primary"
          style={{ opacity: 1, pointerEvents: 'auto' }}
        >
          Explore Work ↓
        </a>
        <a
          href="#about"
          className="flythrough-pill flythrough-pill-subtle"
          style={{ opacity: 1, pointerEvents: 'auto' }}
        >
          Enter Full Portfolio ↓
        </a>
      </div>

      {/* Floating Project Spotlight Pill */}
      <div
        className="flythrough-cnt"
        title="Click to view full project architecture"
        style={{ cursor: 'pointer', opacity: 1 }}
        onClick={() => onSelectProject(currentProject)}
      >
        <i id="flythrough-num">{`00${currentWorkIndex + 1}`}</i>
        <span>
          <i id="flythrough-ttl">{currentProject.title}</i>
          <small id="flythrough-cat">{currentProject.tagline}</small>
        </span>
      </div>

      {/* Work counter & switcher */}
      <div className="flythrough-rt" style={{ opacity: 1, pointerEvents: 'auto' }}>
        <span id="flythrough-works">{`${currentWorkIndex + 1} of ${projects.length} works`}</span>
        <button id="flythrough-home" className="flythrough-pill" type="button" onClick={handleNextProject}>
          ↺ Next project
        </button>
        <a href="#projects" className="flythrough-pill">
          View in Portfolio ↓
        </a>
      </div>

      {/* Display Title */}
      <h1 className="flythrough-title" style={{ opacity: 1, transform: 'scale(1)' }}>
        {personal.name}
      </h1>
    </section>
  );
}
