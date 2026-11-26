import React from 'react';
import { portfolioData } from '../data/portfolioData';

export function Marquee() {
  const { marqueeItems } = portfolioData;

  // Duplicate items for seamless continuous loop
  const duplicatedItems = [...marqueeItems, ...marqueeItems];

  return (
    <div className="kinetic-marquee-wrapper marquee-dir-left marquee-speed-normal marquee-tech" aria-hidden="true">
      <div className="kinetic-marquee-track">
        <div className="kinetic-marquee-group">
          {duplicatedItems.map((item, idx) => (
            <span key={idx} className="kinetic-marquee-item">
              <span className="marquee-text">{item}</span>
              <span className="marquee-sep">✦</span>
            </span>
          ))}
        </div>
        <div className="kinetic-marquee-group" aria-hidden="true">
          {duplicatedItems.map((item, idx) => (
            <span key={`dup-${idx}`} className="kinetic-marquee-item">
              <span className="marquee-text">{item}</span>
              <span className="marquee-sep">✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
