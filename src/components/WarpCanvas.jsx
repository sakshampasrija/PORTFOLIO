import React, { useEffect, useRef } from 'react';

export function WarpCanvas() {
  const canvasRef = useRef(null);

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

    const lines = Array.from({ length: 48 }, (_, i) => ({
      angle: (i / 48) * Math.PI * 2,
      speed: 1.2 + (i % 5) * 0.4
    }));

    let offset = 0;

    const render = () => {
      offset += 0.015;
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const maxR = Math.hypot(cx, cy);

      // Render concentric perspective rings
      ctx.lineWidth = 1;
      for (let r = (offset % 0.1) * maxR; r < maxR; r += 70) {
        const alpha = Math.min(0.25, (r / maxR) * 0.4);
        ctx.strokeStyle = `rgba(255, 76, 36, ${alpha})`;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Render radial rays
      lines.forEach((line) => {
        const x2 = cx + Math.cos(line.angle) * maxR;
        const y2 = cy + Math.sin(line.angle) * maxR;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      });

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section className="rf-warp" aria-label="Business // AI to Impact">
      <div className="rf-pin rf-warp-pin">
        <canvas ref={canvasRef} className="rf-warp-cv" aria-hidden="true" />
        <h2 className="rf-warp-t">Business // AI to Impact</h2>
      </div>
    </section>
  );
}
