import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function Profiles() {
  const { profiles } = portfolioData;

  return (
    <section className="rf-rows" id="profiles" aria-labelledby="profiles-t" style={{ '--c': '#ef3e3e' }}>
      <header className="rf-rows-head">
        <h2 id="profiles-t">
          Where I practice<sup>({`0${profiles.length}`})</sup>
        </h2>
      </header>

      <ul className="rf-list">
        {profiles.map((profile) => (
          <li key={profile.platform}>
            <a
              className="rf-row"
              href={profile.url}
              target="_blank"
              rel="noreferrer"
            >
              <span className="rf-row-i">{profile.index}</span>
              <span
                className="rf-row-t"
                style={{ fontSize: 'max(20px, min(4.8vw, 44px))' }}
              >
                {profile.platform}
              </span>
              <span className="rf-row-c">{profile.handle}</span>
              <ArrowUpRight className="rf-row-a" size={22} />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
