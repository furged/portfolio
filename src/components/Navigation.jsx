import React, { useEffect, useState } from 'react';
import SoundController from './SoundController';
import { PROFILE } from '../data/portfolioData';

export default function Navigation({
  activeTab,
  onSelectTab,
  onRestoreAll,
  soundEnabled,
  onToggleSound,
  startOpen,
  onToggleStart,
  onOpenWindow,
  onReplayBoot,
}) {
  const [clock, setClock] = useState('');

  useEffect(() => {
    const formatNow = () => {
      const d = new Date();
      const dateStr = d.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      });
      const timeStr = d.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
      });
      setClock(`${dateStr}  ${timeStr}`);
    };
    formatNow();
    const timer = setInterval(formatNow, 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <header className="taskbar">
        <nav className="taskbar-left" aria-label="Primary navigation">
          <button
            type="button"
            className={`start-btn ${startOpen ? 'active' : ''}`}
            onClick={onToggleStart}
            aria-expanded={startOpen}
          >
            Start
          </button>

          <span className="taskbar-divider" aria-hidden="true" />

          <button
            type="button"
            className={`nav-tab ${activeTab === 'landing' ? 'active' : ''}`}
            onClick={() => onSelectTab('landing')}
          >
            landing page
          </button>

          <button
            type="button"
            className={`nav-tab ${activeTab === 'mobile' ? 'active' : ''}`}
            onClick={() => onSelectTab('mobile')}
          >
            mobile
          </button>

          <button
            type="button"
            className="nav-plus-btn"
            onClick={onRestoreAll}
            title="Restore all windows"
            aria-label="Restore all windows"
          >
            +
          </button>
        </nav>

        <div className="taskbar-tray">
          <SoundController enabled={soundEnabled} onToggle={onToggleSound} />
          <span>{clock || '12/21/2026  11:58 PM'}</span>
        </div>
      </header>

      {startOpen && (
        <div className="start-menu" role="menu" aria-label="Start Menu">
          <div className="start-sidebar" aria-hidden="true">
            <span>FURGED 2000</span>
          </div>
          <div className="start-items">
            <button
              type="button"
              className="start-item"
              onClick={() => {
                onSelectTab('landing');
                onOpenWindow('meet');
              }}
            >
              <span>Meet Anushka</span>
              <span>&gt;</span>
            </button>
            <button
              type="button"
              className="start-item"
              onClick={() => {
                onSelectTab('landing');
                onOpenWindow('socials');
              }}
            >
              <span>Socials</span>
              <span>&gt;</span>
            </button>
            <button
              type="button"
              className="start-item"
              onClick={() => {
                onSelectTab('landing');
                onOpenWindow('projects');
              }}
            >
              <span>Projects (6)</span>
              <span>&gt;</span>
            </button>
            <button
              type="button"
              className="start-item"
              onClick={() => {
                onSelectTab('landing');
                onOpenWindow('life');
              }}
            >
              <span>life outside terminal.exe</span>
              <span>&gt;</span>
            </button>
            <div className="start-sep" />
            <a
              className="start-item"
              href={PROFILE.resumePath}
              download={PROFILE.resumeFilename}
            >
              <span>Download CV</span>
              <span>PDF</span>
            </a>
            <button type="button" className="start-item" onClick={onToggleSound}>
              <span>Sound Effects</span>
              <span>{soundEnabled ? 'ON' : 'OFF'}</span>
            </button>
            <div className="start-sep" />
            <button type="button" className="start-item" onClick={onReplayBoot}>
              <span>Restart Boot</span>
              <span>...</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
