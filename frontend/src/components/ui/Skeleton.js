import React from 'react';

const Skeleton = ({ width, height = '1rem', count = 1, style = {} }) => {
  const baseStyle = {
    display: 'block',
    width: width || '100%',
    height,
    borderRadius: '2px',
    background: 'linear-gradient(90deg, #EDEAE4 25%, #F5F2ED 50%, #EDEAE4 75%)',
    backgroundSize: '200% 100%',
    animation: 'shimmer 1.6s ease-in-out infinite',
    ...style,
  };

  return (
    <>
      <style>{`
        @keyframes shimmer {
          0%   { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
      `}</style>
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          style={{
            ...baseStyle,
            ...(count > 1 && i < count - 1 ? { marginBottom: '8px' } : {}),
          }}
        />
      ))}
    </>
  );
};

export default Skeleton;
