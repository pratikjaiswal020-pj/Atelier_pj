import React from 'react';
import { T } from '../../styles/tokens';

const variantConfig = {
  new: { label: 'New', color: T.colors.obs },
  limited: { label: 'Limited', color: T.colors.ember },
  sale: { label: 'Sale', color: T.colors.ember },
  soldout: { label: 'Sold Out', color: T.colors.mist },
  default: { label: '', color: T.colors.obs },
};

const Badge = ({ variant = 'default', children, style = {} }) => {
  const config = variantConfig[variant] || variantConfig.default;
  const text = children || config.label;

  return (
    <span style={{
      display: 'inline-block',
      padding: '3px 8px',
      border: `1px solid ${config.color}`,
      color: config.color,
      backgroundColor: 'transparent',
      fontSize: '9px',
      fontFamily: T.typography.fonts.body,
      fontWeight: T.typography.weight.bold,
      letterSpacing: T.typography.tracking.widest,
      textTransform: 'uppercase',
      whiteSpace: 'nowrap',
      lineHeight: 1.5,
      ...style,
    }}>
      {text}
    </span>
  );
};

export default Badge;
