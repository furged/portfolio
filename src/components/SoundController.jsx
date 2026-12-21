import { useCallback, useEffect, useRef } from 'react';

/**
 * Web Audio API retro sound synthesizer.
 * Generates original subtle Windows-98-inspired chimes & clicks without copyrighted audio files.
 * Strictly respects browser autoplay policies by only initializing AudioContext after user interaction.
 */
export function useRetroSound(enabled) {
  const ctxRef = useRef(null);
  const unlockedRef = useRef(false);

  const ensureContext = useCallback(() => {
    if (!enabled) return null;
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    if (!ctxRef.current) {
      ctxRef.current = new AudioCtx();
    }
    if (ctxRef.current.state === 'suspended') {
      ctxRef.current.resume().catch(() => {});
    }
    return ctxRef.current;
  }, [enabled]);

  useEffect(() => {
    const unlock = () => {
      unlockedRef.current = true;
      if (ctxRef.current && ctxRef.current.state === 'suspended') {
        ctxRef.current.resume().catch(() => {});
      }
    };
    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, []);

  const playTone = useCallback(
    (freq, duration, type = 'triangle', volume = 0.04, delay = 0) => {
      if (!enabled || !unlockedRef.current) return;
      const ctx = ensureContext();
      if (!ctx) return;

      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.01);
    },
    [enabled, ensureContext]
  );

  const playClick = useCallback(() => {
    playTone(920, 0.035, 'square', 0.025);
  }, [playTone]);

  const playNav = useCallback(() => {
    playTone(660, 0.045, 'triangle', 0.035);
    playTone(880, 0.055, 'triangle', 0.028, 0.035);
  }, [playTone]);

  const playOpen = useCallback(() => {
    playTone(523.25, 0.06, 'triangle', 0.035, 0);
    playTone(659.25, 0.07, 'triangle', 0.035, 0.045);
    playTone(783.99, 0.09, 'triangle', 0.03, 0.09);
  }, [playTone]);

  const playClose = useCallback(() => {
    playTone(659.25, 0.055, 'triangle', 0.03, 0);
    playTone(440, 0.075, 'triangle', 0.025, 0.04);
  }, [playTone]);

  return { playClick, playNav, playOpen, playClose };
}

export default function SoundController({ enabled, onToggle }) {
  return (
    <button
      type="button"
      className="tray-sound-btn"
      onClick={onToggle}
      title={enabled ? 'Mute retro sounds' : 'Enable retro sounds'}
      aria-label={enabled ? 'Mute retro sounds' : 'Enable retro sounds'}
    >
      {enabled ? (
        <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M2 6H5L9 2.5V13.5L5 10H2V6Z" fill="#111111" />
          <path d="M11.5 5.2C12.4 6 12.9 7 12.9 8C12.9 9 12.4 10 11.5 10.8" stroke="#111111" strokeWidth="1.4" strokeLinecap="square" />
          <path d="M13.5 3.5C14.8 4.7 15.5 6.3 15.5 8C15.5 9.7 14.8 11.3 13.5 12.5" stroke="#111111" strokeWidth="1.4" strokeLinecap="square" />
        </svg>
      ) : (
        <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M2 6H5L9 2.5V13.5L5 10H2V6Z" fill="#666666" />
          <path d="M11.5 5.5L15 9M15 5.5L11.5 9" stroke="#aa0000" strokeWidth="1.5" strokeLinecap="square" />
        </svg>
      )}
    </button>
  );
}
