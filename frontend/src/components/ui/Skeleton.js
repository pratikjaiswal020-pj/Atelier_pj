import React from 'react';
import { T } from '../../styles/tokens';

const Skeleton = ({ width, height, style, circle }) => {
  const skeletonStyle = {
    width: width || '100%',
    height: height || '1rem',
    backgroundColor: '#EAEAEA',
    borderRadius: circle ? '50%' : T.borderRadius.none,
    position: 'relative',
    overflow: 'hidden',
    ...style,
  };

  return (
    <div style={skeletonStyle}>
      <style>
        {`
          @keyframes pulse {
            0% { opacity: 0.6; }
            50% { opacity: 1; }
            100% { opacity: 0.6; }
          }
        `}
      </style>
      <div
        style={{
          width: '100%',
          height: '100%',
          animation: 'pulse 1.5s ease-in-out infinite',
          backgroundColor: 'inherit',
        }}
      />
    </div>
  );
};

export default Skeleton;
