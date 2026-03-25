import React, { useEffect, useCallback } from 'react';
import { T } from '../../styles/tokens';

const Drawer = ({ isOpen, onClose, side = 'right', title, children, style = {} }) => {
  const handleKey = useCallback((e) => {
    if (e.key === 'Escape') onClose();
  }, [onClose]);

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKey);
      document.body.style.overflow = 'hidden';
    } else {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    }
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, handleKey]);

  const sideStyle = {
    left:   { top: 0, left: 0, bottom: 0, width: '360px', maxWidth: '90vw', transform: isOpen ? 'translateX(0)' : 'translateX(-100%)' },
    right:  { top: 0, right: 0, bottom: 0, width: '360px', maxWidth: '90vw', transform: isOpen ? 'translateX(0)' : 'translateX(100%)' },
    bottom: { bottom: 0, left: 0, right: 0, maxHeight: '80vh', transform: isOpen ? 'translateY(0)' : 'translateY(100%)' },
  };

  return (
    <>
      {/* BACKDROP */}
      <div
        onClick={onClose}
        style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: T.colors.overlay,
          backdropFilter: 'blur(2px)',
          zIndex: T.zIndex.drawer - 1,
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? 'auto' : 'none',
          transition: 'opacity 300ms ease',
        }}
      />
      {/* PANEL */}
      <div
        style={{
          position: 'fixed',
          backgroundColor: T.colors.white,
          zIndex: T.zIndex.drawer,
          display: 'flex',
          flexDirection: 'column',
          transition: `transform 400ms cubic-bezier(0.16, 1, 0.3, 1)`,
          overflowY: 'auto',
          ...sideStyle[side],
          ...style,
        }}
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        {/* HEADER */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: `${T.spacing[32]} ${T.spacing[32]} 0 ${T.spacing[32]}`,
          flexShrink: 0,
        }}>
          {title && (
            <h2 style={{
              fontFamily: T.typography.fonts.body,
              fontSize: T.typography.size.xs,
              fontWeight: T.typography.weight.bold,
              letterSpacing: T.typography.tracking.widest,
              textTransform: 'uppercase',
              margin: 0,
            }}>
              {title}
            </h2>
          )}
          <button
            onClick={onClose}
            aria-label="Close"
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: T.colors.mist,
              padding: T.spacing[4],
              marginLeft: 'auto',
              transition: T.transitions.fast,
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = T.colors.obs}
            onMouseLeave={(e) => e.currentTarget.style.color = T.colors.mist}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
        {/* CONTENT */}
        <div style={{ padding: `0 ${T.spacing[32]} ${T.spacing[32]}`, flex: 1, overflowY: 'auto' }}>
          {children}
        </div>
      </div>
    </>
  );
};

export default Drawer;
