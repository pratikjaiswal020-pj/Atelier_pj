import React, { useEffect } from 'react';
import { T } from '../../styles/tokens';

const Drawer = ({ isOpen, onClose, children, side = 'right', title }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const backdropStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    backdropFilter: 'blur(2px)',
    zIndex: T.zIndex.drawer,
    display: 'flex',
    justifyContent: side === 'right' ? 'flex-end' : 'flex-start',
  };

  const drawerStyle = {
    backgroundColor: T.colors.white,
    width: '100%',
    maxWidth: '400px',
    height: '100%',
    padding: T.spacing[32],
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    animation: `drawerSlide${side === 'right' ? 'InRight' : 'InLeft'} 400ms cubic-bezier(0.16, 1, 0.3, 1)`,
  };

  const headerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: T.spacing[32],
  };

  return (
    <div style={backdropStyle} onClick={onClose}>
      <style>
        {`
          @keyframes drawerSlideInRight {
            from { transform: translateX(100%); }
            to { transform: translateX(0); }
          }
          @keyframes drawerSlideInLeft {
            from { transform: translateX(-100%); }
            to { transform: translateX(0); }
          }
        `}
      </style>
      <div style={drawerStyle} onClick={(e) => e.stopPropagation()}>
        <div style={headerStyle}>
          {title && <h3 style={{ 
            fontFamily: T.typography.fonts.heading, 
            margin: 0,
            fontSize: T.typography.size.xl 
          }}>{title}</h3>}
          <button 
            onClick={onClose}
            style={{ 
              background: 'none', 
              border: 'none', 
              fontSize: '20px', 
              cursor: 'pointer',
              marginLeft: 'auto'
            }}
          >
            ✕
          </button>
        </div>
        <div style={{ flex: 1, overflowY: 'auto' }}>
          {children}
        </div>
      </div>
    </div>
  );
};

export default Drawer;
