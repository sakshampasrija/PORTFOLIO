import React from 'react';
import {
  Bot,
  Workflow,
  Sparkles,
  Box,
  FileSpreadsheet,
  Table,
  LineChart,
  Database,
  Atom,
  Code2,
  FileCode,
  Palette,
  Server,
  Globe,
  Shield,
  Calculator,
  BarChart3,
  Briefcase,
  Users,
  GitBranch,
  Cloud,
  Terminal
} from 'lucide-react';
import { GithubIcon } from './Icons';
import { portfolioData } from '../data/portfolioData';

const iconMap = {
  'bot': Bot,
  'workflow': Workflow,
  'sparkles': Sparkles,
  'box': Box,
  'file-spreadsheet': FileSpreadsheet,
  'table': Table,
  'line-chart': LineChart,
  'database': Database,
  'atom': Atom,
  'code': Code2,
  'file-code': FileCode,
  'palette': Palette,
  'server': Server,
  'globe': Globe,
  'shield': Shield,
  'calculator': Calculator,
  'bar-chart': BarChart3,
  'briefcase': Briefcase,
  'users': Users,
  'git-branch': GitBranch,
  'github': GithubIcon,
  'cloud': Cloud,
  'terminal': Terminal
};

export function TechStack() {
  const { techStackGroups } = portfolioData;

  return (
    <section className="ts" id="tech-stack" aria-labelledby="ts-t">
      <div className="rf-mono ts-top">
        <span>[ COMPETENCIES ]</span>
        <span id="ts-t">TOOLS &amp; KNOWLEDGE BASE</span>
      </div>

      {techStackGroups.map((group) => (
        <div key={group.number} className="ts-group">
          <div className="ts-label">
            <span className="rf-mono">{group.number}</span>
            <h3>{group.title}</h3>
          </div>

          <div className="ts-body">
            <ul className="ts-grid">
              {group.skills.map((skill) => {
                const IconComponent = iconMap[skill.icon] || Code2;
                return (
                  <li
                    key={skill.name}
                    className="ts-tile"
                    style={{ opacity: 1, transform: 'translateY(0)' }}
                  >
                    <div style={{ color: '#ff4c24', marginBottom: '8px' }}>
                      <IconComponent size={32} strokeWidth={1.75} />
                    </div>
                    <span className="rf-mono">{skill.name}</span>
                  </li>
                );
              })}
            </ul>

            {group.chips && (
              <ul className="ts-chips">
                {group.chips.map((chip) => (
                  <li key={chip} className="rf-mono">
                    {chip}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ))}
    </section>
  );
}
