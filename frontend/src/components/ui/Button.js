import React, { useState } from 'react';
import { T } from '../../styles/tokens';

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  disabled = false,
  loading = false,
  onClick,
  style = {},
  ...rest
}) => {
  const [isPressed, setIsPressed] = useState(false);

  const sizeStyles = {
    sm: { padding: '8px 20px', fontSize: T.typography.size.xs, letterSpacing: T.typography.tracking.widest },
    md: { padding: '12px 28px', fontSize: T.typography.size.xs, letterSpacing: T.typography.tracking.widest },
    lg: { padding: '16px 40px', fontSize: T.typography.size.sm, letterSpacing: T.typography.tracking.wider },
  };

  const variantStyles = {
    primary: {
      backgroundColor: T.colors.obs,
      color: T.colors.white,
      border: `1px solid ${T.colors.obs}`,
    },
    secondary: {
      backgroundColor: T.colors.white,
      color: T.colors.obs,
      border: `1px solid ${T.colors.white}`,
    },
    ghost: {
      backgroundColor: 'transparent',
      color: T.colors.obs,
      border: `1px solid ${T.colors.obs}`,
    },
    danger: {
      backgroundColor: T.colors.ember,
      color: T.colors.white,
      border: `1px solid ${T.colors.ember}`,
    },
  };

  const baseStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    fontFamily: T.typography.fonts.body,
    fontWeight: T.typography.weight.semibold,
    textTransform: 'uppercase',
    cursor: disabled || loading ? 'not-allowed' : 'pointer',
    borderRadius: T.borderRadius.none,
    transition: 'background-color 200ms ease, color 200ms ease, opacity 200ms ease, transform 120ms ease',
    transform: isPressed && !disabled ? 'scale(0.97)' : 'scale(1)',
    opacity: disabled ? 0.5 : 1,
    outline: 'none',
    whiteSpace: 'nowrap',
    userSelect: 'none',
    ...sizeStyles[size],
    ...variantStyles[variant],
    ...style,
  };

  return (
    <button
      type={type}
      style={baseStyle}
      disabled={disabled || loading}
      onClick={onClick}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      onMouseLeave={() => setIsPressed(false)}
      onFocus={(e) => {
        e.currentTarget.style.outline = `2px solid ${T.colors.sand}`;
        e.currentTarget.style.outlineOffset = '2px';
      }}
      onBlur={(e) => {
        e.currentTarget.style.outline = 'none';
      }}
      {...rest}
    >
      {loading ? (
        <>
          <span style={{
            display: 'inline-block',
            width: '14px',
            height: '14px',
            border: '2px solid rgba(255,255,255,0.3)',
            borderTopColor: 'currentColor',
            borderRadius: '50%',
            animation: 'btnSpin 0.7s linear infinite',
          }} />
          <style>{`@keyframes btnSpin { to { transform: rotate(360deg); } }`}</style>
        </>
      ) : children}
    </button>
  );
};

export default Button;
