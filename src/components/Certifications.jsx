import React from 'react';
import { CERTIFICATIONS } from '../data/portfolioData';

export default function Certifications() {
  return (
    <section aria-labelledby="certifications-heading">
      <h3 id="certifications-heading" className="section-heading">
        CERTIFICATIONS
      </h3>
      <ul className="cert-list">
        {CERTIFICATIONS.map((cert) => (
          <li key={cert.title} className="cert-item">
            <span className="cert-year">[{cert.year}]</span>
            <span>{cert.title}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
