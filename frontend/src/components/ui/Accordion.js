import React, { useState, useRef, useEffect } from 'react';
import { T } from '../../styles/tokens';

const Accordion = ({ title, children, defaultOpen = false }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [height, setHeight] = useState(defaultOpen ? 'auto' : '0px');
  const contentRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setHeight(`${contentRef.current.scrollHeight}px`);
    } else {
      setHeight('0px');
    }
  }, [isOpen]);

  const containerStyle = {
    borderBottom: `1px solid #E0E0E0`,
    width: '100%',
  };

  const headerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: `${T.spacing[24]} 0`,
    cursor: 'pointer',
    fontFamily: T.typography.fonts.body,
    fontSize: T.typography.size.sm,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
    color: T.colors.obs,
  };

  const contentContainerStyle = {
    height: height,
    overflow: 'hidden',
    transition: 'height 400ms cubic-bezier(0.16, 1, 0.3, 1)',
  };

  const contentStyle = {
    paddingBottom: T.spacing[24],
    fontFamily: T.typography.fonts.body,
    fontSize: T.typography.size.sm,
    lineHeight: T.typography.lineHeight.relaxed,
    color: T.colors.mist,
  };

  return (
    <div style={containerStyle}>
      <div style={headerStyle} onClick={() => setIsOpen(!isOpen)}>
        <span>{title}</span>
        <span style={{ 
          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
          transition: 'transform 400ms ease'
        }}>
          ↓
        </span>
      </div>
      <div style={contentContainerStyle}>
        <div ref={contentRef} style={contentStyle}>
          {children}
        </div>
      </div>
    </div>
  );
};

export default Accordion;
