import React from 'react';
import { SKILLS } from '../data/portfolioData';
import { SkillIcon } from './Icons';

export default function Skills() {
  return (
    <section aria-labelledby="skills-heading">
      <h3 id="skills-heading" className="section-heading">
        SKILLS
      </h3>
      <div className="skills-grid" role="list" aria-label="Technical skills">
        {SKILLS.map((skill) => (
          <div
            key={skill.id}
            className="skill-badge"
            role="listitem"
            tabIndex={0}
            aria-label={`${skill.name} (${skill.category})`}
          >
            <SkillIcon id={skill.id} />
            <span className="skill-tooltip">{skill.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
