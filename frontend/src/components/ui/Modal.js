import React, { useEffect, useRef } from 'react';
import { T } from '../../styles/tokens';
import Button from './Button';

const Modal = ({ isOpen, onClose, title, children, maxWidth = '600px' }) => {
  const modalRef = useRef(null);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const backdropStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    backdropFilter: 'blur(4px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: T.zIndex.modal,
    padding: T.spacing[24],
  };

  const contentStyle = {
    backgroundColor: T.colors.white,
    width: '100%',
    maxWidth: maxWidth,
    padding: T.spacing[48],
    position: 'relative',
    maxHeight: '90vh',
    overflowY: 'auto',
    animation: 'modalSlideUp 400ms cubic-bezier(0.16, 1, 0.3, 1)',
  };

  const headerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: T.spacing[32],
  };

  const titleStyle = {
    fontFamily: T.typography.fonts.heading,
    fontSize: T.typography.size['2xl'],
    margin: 0,
  };

  return (
    <div style={backdropStyle} onClick={onClose}>
      <style>
        {`
          @keyframes modalSlideUp {
            from { transform: translateY(20px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
          }
        `}
      </style>
      <div 
        ref={modalRef}
        style={contentStyle} 
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <div style={headerStyle}>
          <h2 style={titleStyle}>{title}</h2>
          <Button 
            variant="ghost" 
            onClick={onClose}
            style={{ padding: 0, minWidth: 'auto', textDecoration: 'none' }}
          >
            ✕
          </Button>
        </div>
        <div>{children}</div>
      </div>
    </div>
  );
};

export default Modal;
