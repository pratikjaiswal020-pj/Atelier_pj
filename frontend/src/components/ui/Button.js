import React from 'react';
import { T } from '../../styles/tokens';

const Button = ({
  children,
  variant = 'primary', // primary, secondary, ghost, danger
  size = 'md',        // sm, md, lg
  onMouseDown,
  style,
  disabled,
  ...props
}) => {
  const [isPressed, setIsPressed] = React.useState(false);

  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return {
          backgroundColor: T.colors.obs,
          color: T.colors.white,
          border: 'none',
        };
      case 'secondary':
        return {
          backgroundColor: T.colors.sand,
          color: T.colors.obs,
          border: 'none',
        };
      case 'ghost':
        return {
          backgroundColor: 'transparent',
          color: T.colors.obs,
          border: 'none',
          paddingLeft: 0,
          paddingRight: 0,
          textDecoration: 'underline',
          textUnderlineOffset: '4px',
        };
      case 'danger':
        return {
          backgroundColor: T.colors.ember,
          color: T.colors.white,
          border: 'none',
        };
      default:
        return {};
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case 'sm':
        return {
          padding: `${T.spacing[8]} ${T.spacing[16]}`,
          fontSize: T.typography.size.xs,
        };
      case 'lg':
        return {
          padding: `${T.spacing[24]} ${T.spacing[48]}`,
          fontSize: T.typography.size.lg,
        };
      default: // md
        return {
          padding: `${T.spacing[16]} ${T.spacing[32]}`,
          fontSize: T.typography.size.sm,
        };
    }
  };

  const baseStyles = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
    fontWeight: '600',
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: T.transitions.fast,
    opacity: disabled ? 0.5 : 1,
    transform: isPressed ? 'scale(0.97)' : 'scale(1)',
    fontFamily: T.typography.fonts.body,
    outline: 'none',
    border: 'none',
    whiteSpace: 'nowrap',
    ...getVariantStyles(),
    ...getSizeStyles(),
    ...style,
  };

  const handleMouseDown = (e) => {
    if (!disabled) setIsPressed(true);
    if (onMouseDown) onMouseDown(e);
  };

  const handleMouseUp = () => setIsPressed(false);
  const handleMouseLeave = () => setIsPressed(false);

  return (
    <button
      {...props}
      style={baseStyles}
      disabled={disabled}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </button>
  );
};

export default Button;
