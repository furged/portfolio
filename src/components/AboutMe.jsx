import React from 'react';
import { PROFILE } from '../data/portfolioData';

export default function AboutMe() {
  return (
    <section aria-labelledby="about-heading">
      <h1 id="about-heading" className="about-heading">
        <span className="about-word">about</span>
        <span className="me-word">me!</span>
      </h1>
      <h2 className="owner-name">{PROFILE.name}</h2>
      <p className="about-bio">{PROFILE.aboutParagraph}</p>
    </section>
  );
}
