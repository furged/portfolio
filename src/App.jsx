import React, { useCallback, useState } from 'react';
import BootScreen from './components/BootScreen';
import Navigation from './components/Navigation';
import Desktop from './components/Desktop';
import { useRetroSound } from './components/SoundController';

const INITIAL_WINDOWS = {
  meet: { isOpen: true, isMinimized: false, zIndex: 10, pos: { x: 24, y: 10 } },
  socials: { isOpen: true, isMinimized: false, zIndex: 15, pos: { x: 240, y: 310 } },
  life: { isOpen: true, isMinimized: false, zIndex: 12, pos: { x: 0, y: 0 } },
  projects: { isOpen: true, isMinimized: false, zIndex: 8, pos: { x: 0, y: 0 } },
};

export default function App() {
  const [booted, setBooted] = useState(false);
  const [activeTab, setActiveTab] = useState('landing');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [startOpen, setStartOpen] = useState(false);
  const [windows, setWindows] = useState(INITIAL_WINDOWS);
  const [topZ, setTopZ] = useState(20);
  const [activeWindowId, setActiveWindowId] = useState('socials');

  const { playClick, playNav, playOpen, playClose } = useRetroSound(soundEnabled);

  const handleFocusWindow = useCallback(
    (id) => {
      setActiveWindowId(id);
      setTopZ((prev) => {
        const next = prev + 1;
        setWindows((w) => ({
          ...w,
          [id]: { ...w[id], zIndex: next },
        }));
        return next;
      });
    },
    []
  );

  const handleMoveWindow = useCallback((id, pos) => {
    setWindows((w) => ({
      ...w,
      [id]: { ...w[id], pos },
    }));
  }, []);

  const handleMinimizeWindow = useCallback(
    (id) => {
      playClick();
      setWindows((w) => ({
        ...w,
        [id]: { ...w[id], isMinimized: !w[id].isMinimized },
      }));
    },
    [playClick]
  );

  const handleCloseWindow = useCallback(
    (id) => {
      playClose();
      setWindows((w) => ({
        ...w,
        [id]: { ...w[id], isOpen: false },
      }));
    },
    [playClose]
  );

  const handleOpenWindow = useCallback(
    (id) => {
      playOpen();
      setStartOpen(false);
      setTopZ((prev) => {
        const next = prev + 1;
        setWindows((w) => ({
          ...w,
          [id]: { ...w[id], isOpen: true, isMinimized: false, zIndex: next },
        }));
        return next;
      });
      setActiveWindowId(id);

      setTimeout(() => {
        const el = document.getElementById(`win-${id}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 40);
    },
    [playOpen]
  );

  const handleRestoreAll = useCallback(() => {
    playOpen();
    setStartOpen(false);
    setActiveTab('landing');
    setWindows(INITIAL_WINDOWS);
    setTopZ(20);
    setActiveWindowId('socials');
  }, [playOpen]);

  const handleSelectTab = useCallback(
    (tab) => {
      playNav();
      setStartOpen(false);
      setActiveTab(tab);
    },
    [playNav]
  );

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => !prev);
  }, []);

  return (
    <>
      {!booted && <BootScreen onFinish={() => setBooted(true)} />}

      <Navigation
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onRestoreAll={handleRestoreAll}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        startOpen={startOpen}
        onToggleStart={() => {
          playClick();
          setStartOpen((prev) => !prev);
        }}
        onOpenWindow={handleOpenWindow}
        onReplayBoot={() => {
          playClick();
          setStartOpen(false);
          setBooted(false);
        }}
      />

      <Desktop
        activeTab={activeTab}
        windows={windows}
        activeWindowId={activeWindowId}
        onFocusWindow={handleFocusWindow}
        onMoveWindow={handleMoveWindow}
        onMinimizeWindow={handleMinimizeWindow}
        onCloseWindow={handleCloseWindow}
        onOpenWindow={handleOpenWindow}
        onSoundClick={playClick}
        onCloseStart={() => startOpen && setStartOpen(false)}
      />
    </>
  );
}
