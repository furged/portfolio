import React from 'react';
import { PROJECTS } from '../data/portfolioData';

export default function Projects({ onLinkClick }) {
  return (
    <div className="projects-grid">
      {PROJECTS.map((project) => (
        <article key={project.id} className="project-card">
          <div>
            <h4 className="project-title">{project.name}</h4>
            <p className="project-desc">{project.description}</p>
            <ul className="project-highlights">
              {project.highlights.slice(0, 4).map((hl) => (
                <li key={hl}>{hl}</li>
              ))}
            </ul>
          </div>

          <div>
            <div className="project-tech" aria-label="Technology stack">
              {project.tech.map((t) => (
                <span key={t} className="tech-tag">
                  {t}
                </span>
              ))}
            </div>
            <div className="project-links">
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="win-btn"
                onClick={onLinkClick}
              >
                GitHub Repo
              </a>
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="win-btn"
                  onClick={onLinkClick}
                >
                  Live Demo
                </a>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
