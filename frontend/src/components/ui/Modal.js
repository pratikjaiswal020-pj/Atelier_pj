import React, { useEffect, useRef, useCallback } from 'react';
import { T } from '../../styles/tokens';

const FOCUSABLE = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

const Modal = ({ isOpen, onClose, title, children, style = {} }) => {
  const overlayRef = useRef(null);
  const modalRef = useRef(null);

  // Focus trap
  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Escape') { onClose(); return; }
    if (e.key !== 'Tab') return;
    const focusable = [...modalRef.current.querySelectorAll(FOCUSABLE)];
    if (!focusable.length) { e.preventDefault(); return; }
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey) {
      if (document.activeElement === first) { e.preventDefault(); last.focus(); }
    } else {
      if (document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  }, [onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.addEventListener('keydown', handleKeyDown);
      setTimeout(() => {
        const focusable = modalRef.current?.querySelectorAll(FOCUSABLE);
        if (focusable?.length) focusable[0].focus();
      }, 50);
    } else {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, handleKeyDown]);

  if (!isOpen) return null;

  return (
    <div
      ref={overlayRef}
      onClick={(e) => { if (e.target === overlayRef.current) onClose(); }}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: T.colors.overlay,
        backdropFilter: 'blur(4px)',
        zIndex: T.zIndex.modal,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: T.spacing[32],
        animation: 'modalFadeIn 200ms ease forwards',
      }}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        ref={modalRef}
        style={{
          backgroundColor: T.colors.white,
          maxWidth: '600px',
          width: '100%',
          maxHeight: '85vh',
          overflowY: 'auto',
          padding: T.spacing[48],
          position: 'relative',
          animation: 'modalSlideIn 250ms cubic-bezier(0.16, 1, 0.3, 1) forwards',
          ...style,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: T.spacing[32] }}>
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
              padding: T.spacing[8],
              color: T.colors.mist,
              lineHeight: 1,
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
        {children}
      </div>
      <style>{`
        @keyframes modalFadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes modalSlideIn { from { opacity: 0; transform: translateY(16px) scale(0.98); } to { opacity: 1; transform: translateY(0) scale(1); } }
      `}</style>
    </div>
  );
};

export default Modal;
