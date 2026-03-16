import React from 'react';
import { T } from '../../styles/tokens';

const Badge = ({ children, variant = 'primary', style }) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'limited':
        return {
          border: `1px solid ${T.colors.sand}`,
          color: T.colors.obs,
        };
      case 'new':
        return {
          border: `1px solid ${T.colors.obs}`,
          color: T.colors.obs,
        };
      case 'soldout':
        return {
          backgroundColor: 'rgba(155, 155, 155, 0.1)',
          color: T.colors.mist,
          textDecoration: 'line-through',
        };
      default:
        return {
          border: `1px solid #E0E0E0`,
          color: T.colors.mist,
        };
    }
  };

  const badgeStyle = {
    display: 'inline-flex',
    padding: '4px 12px',
    fontSize: '10px',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: '0.15em',
    fontFamily: T.typography.fonts.body,
    ...getVariantStyles(),
    ...style,
  };

  return <span style={badgeStyle}>{children}</span>;
};

export default Badge;
