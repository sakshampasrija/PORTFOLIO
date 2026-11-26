import React from 'react';
import { portfolioData } from '../data/portfolioData';

export function Toolkit() {
  const { toolkit } = portfolioData;

  return (
    <section className="rf-rules" id="skills" aria-labelledby="skills-t">
      <div className="rf-mono rf-rules-top">
        <span>[ TOOLKIT ]</span>
        <span id="skills-t">THINGS I WORK WITH</span>
      </div>

      <div className="rf-rules-panel">
        <ol>
          {toolkit.map((item) => (
            <li key={item.id} className="rf-rule" style={{ opacity: 1 }}>
              <span>{item.id}<i>.</i></span>
              <b>{item.category}</b>
              <em> — {item.skills}</em><i>.</i>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
