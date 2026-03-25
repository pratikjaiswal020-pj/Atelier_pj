import React, { useState, useRef, useEffect } from 'react';
import { T } from '../../styles/tokens';

const Accordion = ({ title, children, defaultOpen = false, style = {} }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const contentRef = useRef(null);
  const [maxHeight, setMaxHeight] = useState(defaultOpen ? '1000px' : '0px');

  useEffect(() => {
    if (isOpen) {
      setMaxHeight(`${contentRef.current?.scrollHeight || 1000}px`);
    } else {
      setMaxHeight('0px');
    }
  }, [isOpen]);

  return (
    <div style={{ borderBottom: '1px solid #E8E5E0', ...style }}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: `${T.spacing[24]} 0`,
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left',
          fontFamily: T.typography.fonts.body,
          fontSize: T.typography.size.xs,
          fontWeight: T.typography.weight.bold,
          letterSpacing: T.typography.tracking.widest,
          textTransform: 'uppercase',
          color: T.colors.obs,
        }}
      >
        <span>{title}</span>
        <span style={{
          display: 'inline-flex',
          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
          transition: `transform ${T.transitions.slow}`,
          color: T.colors.mist,
        }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </span>
      </button>
      <div
        ref={contentRef}
        style={{
          maxHeight,
          overflow: 'hidden',
          transition: `max-height 400ms cubic-bezier(0.16, 1, 0.3, 1)`,
        }}
      >
        <div style={{
          paddingBottom: T.spacing[32],
          fontSize: T.typography.size.sm,
          lineHeight: T.typography.lineHeight.relaxed,
          color: T.colors.mist,
        }}>
          {children}
        </div>
      </div>
    </div>
  );
};

export default Accordion;
