import React, { useEffect, useState } from 'react';

const BOOT_LINES = [
  'ANUSHKA_OS [Version 2000.04.18]',
  'Initializing kernel: furged/ai-research...',
  'Mounting retrieval_pipelines & phonetic_tokenizer...',
  'Loading desktop environment...',
];

export default function BootScreen({ onFinish }) {
  const [step, setStep] = useState(1);

  useEffect(() => {
    const t1 = setTimeout(() => setStep(2), 260);
    const t2 = setTimeout(() => setStep(3), 560);
    const t3 = setTimeout(() => setStep(4), 860);
    const t4 = setTimeout(() => onFinish(), 1350);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onFinish]);

  return (
    <div className="boot-overlay" role="dialog" aria-modal="true" aria-label="System startup">
      <div className="boot-dialog">
        <div className="win-titlebar">
          <span className="win-title-text">SYSTEM_BOOT.EXE</span>
          <div className="win-controls">
            <button
              type="button"
              className="win-ctrl-btn"
              onClick={onFinish}
              aria-label="Skip boot screen"
              title="Skip"
            >
              ×
            </button>
          </div>
        </div>
        <div className="boot-body">
          <div className="boot-header">
            <span className="boot-logo">ANUSHKA SHAKYA</span>
            <span className="boot-ver">AI / RESEARCH</span>
          </div>

          <div className="boot-log" aria-live="polite">
            {BOOT_LINES.slice(0, step).map((line) => (
              <div key={line}>{line}</div>
            ))}
          </div>

          <div className="boot-progress-track" aria-hidden="true">
            {Array.from({ length: step * 5 }).map((_, idx) => (
              <div key={idx} className="boot-progress-block" />
            ))}
          </div>

          <div className="boot-actions">
            <button type="button" className="win-btn" onClick={onFinish}>
              Skip &gt;&gt;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
