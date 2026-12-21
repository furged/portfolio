import React, { useState } from 'react';
import { PROFILE } from '../data/portfolioData';

export default function MeetAnushka({ onOpenSocials }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div>
      <div className="meet-photo-frame">
        {!imgError ? (
          <img
            src={PROFILE.photoPath}
            alt="Anushka Shakya"
            className="meet-photo"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="meet-photo-placeholder" role="img" aria-label="Profile photo placeholder">
            <strong>[ PROFILE PHOTO ]</strong>
            <span>Place real photograph at:</span>
            <code>public/assets/profile.jpg</code>
          </div>
        )}
      </div>

      <div className="meet-meta">
        <div className="meet-meta-header">
          <span className="meet-meta-name">{PROFILE.name}</span>
          <span className="meet-meta-role">{PROFILE.role}</span>
        </div>
        <p className="meet-meta-intro">{PROFILE.meetIntro}</p>
        <div className="cv-action-row">
          <a className="win-btn" href={`mailto:${PROFILE.email}`}>
            Email
          </a>
          <button type="button" className="win-btn" onClick={onOpenSocials}>
            Socials
          </button>
        </div>
      </div>
    </div>
  );
}
