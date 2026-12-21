import React from 'react';
import { SOCIALS } from '../data/portfolioData';
import { SocialIcon } from './Icons';

export default function Socials() {
  return (
    <div className="socials-list" role="list" aria-label="Social and contact links">
      {SOCIALS.map((item) => {
        const isMail = item.url.startsWith('mailto:');
        return (
          <a
            key={item.id}
            href={item.url}
            className="social-link-row"
            role="listitem"
            {...(!isMail ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            <span className={item.id === 'github' ? 'social-fill-icon' : ''}>
              <SocialIcon id={item.id} />
            </span>
            <span className="social-platform">{item.label}</span>
            <span className="social-handle">{item.handle}</span>
          </a>
        );
      })}
    </div>
  );
}
