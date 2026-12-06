import React, { useState, useEffect } from 'react';
import { portfolioData } from '../data/portfolioData';

export function StoryPicker() {
  const { stories } = portfolioData;
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById('about-story');
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, -rect.top / (rect.height - window.innerHeight || 1)));
      const nextIdx = Math.min(stories.length - 1, Math.floor(progress * stories.length));
      setActiveIndex(nextIdx);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [stories.length]);

  return (
    <section className="rf-picker" id="about-story" aria-label="About Story">
      <div className="rf-pin">
        <span className="rf-mono rf-tag">[ ABOUT ] · PERSPECTIVE</span>

        {stories.map((story, idx) => (
          <div
            key={story.number}
            className={`rf-pick ${idx === activeIndex ? 'on' : ''}`}
            onClick={() => setActiveIndex(idx)}
            style={{ cursor: 'pointer' }}
          >
            <div className="rf-pick-head">
              <span className="rf-pick-n">{story.number}</span>
              <h2>{story.title}</h2>
            </div>
            <hr />
            <p className="rf-mono">{story.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
