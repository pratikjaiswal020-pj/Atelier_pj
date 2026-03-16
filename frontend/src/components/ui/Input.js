import React, { useState } from 'react';
import { T } from '../../styles/tokens';

const Input = ({
  label,
  value,
  onChange,
  type = 'text',
  error,
  icon,
  style,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const isFilled = value && value.length > 0;

  const containerStyle = {
    position: 'relative',
    marginBottom: T.spacing[24],
    width: '100%',
    ...style,
  };

  const labelStyle = {
    position: 'absolute',
    left: '0',
    top: isFocused || isFilled ? '-12px' : '14px',
    fontSize: isFocused || isFilled ? T.typography.size.xs : T.typography.size.sm,
    color: error ? T.colors.ember : (isFocused ? T.colors.obs : T.colors.mist),
    transition: 'all 200ms cubic-bezier(0.4, 0, 0.2, 1)',
    pointerEvents: 'none',
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
    fontWeight: '500',
  };

  const inputStyle = {
    width: '100%',
    padding: `${T.spacing[16]} 0`,
    fontSize: T.typography.size.md,
    backgroundColor: 'transparent',
    border: 'none',
    borderBottom: `1px solid ${error ? T.colors.ember : (isFocused ? T.colors.obs : '#E0E0E0')}`,
    outline: 'none',
    transition: T.transitions.base,
    fontFamily: T.typography.fonts.body,
    color: T.colors.obs,
  };

  const errorStyle = {
    fontSize: T.typography.size.xs,
    color: T.colors.ember,
    marginTop: T.spacing[4],
    fontFamily: T.typography.fonts.body,
  };

  return (
    <div style={containerStyle}>
      <label style={labelStyle}>{label}</label>
      <input
        {...props}
        type={type}
        value={value}
        onChange={onChange}
        style={inputStyle}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      />
      {error && <div style={errorStyle}>{error}</div>}
    </div>
  );
};

export default Input;
