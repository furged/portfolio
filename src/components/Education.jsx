import React from 'react';
import { EDUCATION } from '../data/portfolioData';

export default function Education() {
  return (
    <section aria-labelledby="education-heading">
      <h3 id="education-heading" className="section-heading">
        EDUCATION
      </h3>
      {EDUCATION.map((edu) => (
        <div key={edu.institution} className="edu-item">
          <div className="edu-period">
            {edu.period} · {edu.location}
          </div>
          <div className="edu-school">{edu.institution}</div>
          <div className="edu-degree">{edu.degree}</div>
        </div>
      ))}
    </section>
  );
}
