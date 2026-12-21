import React, { useEffect, useRef, useState } from 'react';

export default function Window({
  id,
  title,
  isOpen,
  isMinimized,
  isActive,
  zIndex,
  position,
  width,
  floating = true,
  className = '',
  onFocus,
  onMove,
  onMinimize,
  onClose,
  children,
}) {
  const [dragging, setDragging] = useState(false);
  const dragOriginRef = useRef(null);

  useEffect(() => {
    if (!dragging) return;

    const handlePointerMove = (e) => {
      if (!dragOriginRef.current || !onMove) return;
      const dx = e.clientX - dragOriginRef.current.startX;
      const dy = e.clientY - dragOriginRef.current.startY;
      onMove(id, {
        x: dragOriginRef.current.origX + dx,
        y: Math.max(-10, dragOriginRef.current.origY + dy),
      });
    };

    const handlePointerUp = () => {
      setDragging(false);
      dragOriginRef.current = null;
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, [dragging, id, onMove]);

  if (!isOpen) return null;

  const handleTitlePointerDown = (e) => {
    if (e.target.closest('button')) return;
    onFocus?.(id);
    if (!floating || !position) return;

    e.currentTarget.setPointerCapture?.(e.pointerId);
    dragOriginRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: position.x,
      origY: position.y,
    };
    setDragging(true);
  };

  const style =
    floating && position
      ? {
          position: 'absolute',
          left: `${position.x}px`,
          top: `${position.y}px`,
          width: width || '340px',
          zIndex,
        }
      : {
          position: 'relative',
          width: '100%',
          zIndex,
        };

  return (
    <section
      id={`win-${id}`}
      className={`win-window ${floating ? 'floating-desktop-win' : ''} ${
        isMinimized ? 'minimized' : ''
      } ${dragging ? 'dragging' : ''} ${className}`}
      style={style}
      onPointerDown={() => onFocus?.(id)}
      aria-label={title}
    >
      <div
        className={`win-titlebar ${isActive ? '' : 'inactive'} ${dragging ? 'dragging' : ''}`}
        onPointerDown={handleTitlePointerDown}
      >
        <span className="win-title-text">{title}</span>
        <div className="win-controls">
          <button
            type="button"
            className="win-ctrl-btn"
            onClick={(e) => {
              e.stopPropagation();
              onMinimize?.(id);
            }}
            aria-label={`Minimize ${title}`}
            title={isMinimized ? 'Restore' : 'Minimize'}
          >
            _
          </button>
          <button
            type="button"
            className="win-ctrl-btn"
            onClick={(e) => {
              e.stopPropagation();
              onClose?.(id);
            }}
            aria-label={`Close ${title}`}
            title="Close"
          >
            ×
          </button>
        </div>
      </div>
      <div className="win-body">{children}</div>
    </section>
  );
}
