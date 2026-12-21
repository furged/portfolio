import React, { useState } from 'react';
import AboutMe from './AboutMe';
import Skills from './Skills';
import Education from './Education';
import Certifications from './Certifications';
import MeetAnushka from './MeetAnushka';
import Socials from './Socials';
import LifeOutsideTerminal from './LifeOutsideTerminal';
import Projects from './Projects';
import Window from './Window';
import { PROFILE } from '../data/portfolioData';

export default function Desktop({
  activeTab,
  windows,
  activeWindowId,
  onFocusWindow,
  onMoveWindow,
  onMinimizeWindow,
  onCloseWindow,
  onOpenWindow,
  onSoundClick,
  onCloseStart,
}) {
  const [cvStatus, setCvStatus] = useState('');
  const isMobilePreview = activeTab === 'mobile';

  const handleResumeDownload = async (e) => {
    onSoundClick?.();
    try {
      const res = await fetch(PROFILE.resumePath, { method: 'HEAD' });
      if (!res.ok) {
        e.preventDefault();
        setCvStatus('Place Anushka_Shakya_Resume.pdf in public/assets/ to enable download.');
      } else {
        setCvStatus('');
      }
    } catch {
      // Allow browser default link behavior if HEAD check fails
    }
  };

  return (
    <main
      className={`desktop-canvas ${isMobilePreview ? 'mobile-preview-frame' : ''}`}
      onClick={onCloseStart}
    >
      <div className="desktop-grid">
        {/* LEFT COLUMN: Editorial About Me, Skills, Education, Certifications, CV */}
        <div className="editorial-column">
          <AboutMe />
          <Skills />
          <Education />
          <Certifications />

          <div className="cv-action-row">
            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeFilename}
              className="win-btn"
              onClick={handleResumeDownload}
            >
              Download CV
            </a>
            {!windows.projects.isOpen && (
              <button
                type="button"
                className="win-btn"
                onClick={() => onOpenWindow('projects')}
              >
                Open Projects (6)
              </button>
            )}
          </div>
          {cvStatus && (
            <p
              role="status"
              style={{
                marginTop: '8px',
                fontFamily: 'Pixelify Sans, monospace',
                fontSize: '13px',
                color: '#990000',
              }}
            >
              {cvStatus}
            </p>
          )}
        </div>

        {/* RIGHT COLUMN: Floating Windows (MEET ANUSHKA + SOCIALS + life outside terminal.exe) */}
        <div className="windows-stage">
          <Window
            id="meet"
            title="MEET ANUSHKA"
            isOpen={windows.meet.isOpen}
            isMinimized={windows.meet.isMinimized}
            isActive={activeWindowId === 'meet'}
            zIndex={windows.meet.zIndex}
            position={windows.meet.pos}
            width="390px"
            floating={!isMobilePreview}
            onFocus={onFocusWindow}
            onMove={onMoveWindow}
            onMinimize={onMinimizeWindow}
            onClose={onCloseWindow}
          >
            <MeetAnushka onOpenSocials={() => onOpenWindow('socials')} />
          </Window>

          <Window
            id="socials"
            title="SOCIALS"
            isOpen={windows.socials.isOpen}
            isMinimized={windows.socials.isMinimized}
            isActive={activeWindowId === 'socials'}
            zIndex={windows.socials.zIndex}
            position={windows.socials.pos}
            width="365px"
            floating={!isMobilePreview}
            onFocus={onFocusWindow}
            onMove={onMoveWindow}
            onMinimize={onMinimizeWindow}
            onClose={onCloseWindow}
          >
            <Socials />
          </Window>
        </div>
      </div>

      {/* FEATURED PROJECTS WINDOW (All 6 Projects) */}
      <div className="projects-section">
        <Window
          id="projects"
          title="FEATURED_PROJECTS.EXE (6)"
          isOpen={windows.projects.isOpen}
          isMinimized={windows.projects.isMinimized}
          isActive={activeWindowId === 'projects'}
          zIndex={windows.projects.zIndex}
          floating={false}
          onFocus={onFocusWindow}
          onMinimize={onMinimizeWindow}
          onClose={onCloseWindow}
        >
          <Projects onLinkClick={onSoundClick} />
        </Window>
      </div>

      {/* LIFE OUTSIDE TERMINAL WINDOW (Below Projects) */}
      <div className="life-section">
        <Window
          id="life"
          title="life outside terminal.exe"
          isOpen={windows.life.isOpen}
          isMinimized={windows.life.isMinimized}
          isActive={activeWindowId === 'life'}
          zIndex={windows.life.zIndex}
          position={windows.life.pos}
          width="340px"
          floating={!isMobilePreview}
          onFocus={onFocusWindow}
          onMove={onMoveWindow}
          onMinimize={onMinimizeWindow}
          onClose={onCloseWindow}
        >
          <LifeOutsideTerminal />
        </Window>
      </div>

      <footer className="arch-footer">i use arch btw</footer>
    </main>
  );
}
