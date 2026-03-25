import React, { useState, useId } from 'react';
import { T } from '../../styles/tokens';

const Input = ({
  label,
  type = 'text',
  value,
  onChange,
  error,
  valid,
  required,
  disabled,
  style = {},
  inputStyle = {},
  icon,
  ...rest
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const id = useId();
  const hasValue = value && value.length > 0;
  const isFloated = isFocused || hasValue;

  const wrapperStyle = {
    position: 'relative',
    marginBottom: T.spacing[24],
    ...style,
  };

  const labelStyle = {
    position: 'absolute',
    left: 0,
    top: isFloated ? '-18px' : '14px',
    fontSize: isFloated ? T.typography.size.xs : T.typography.size.sm,
    fontFamily: T.typography.fonts.body,
    fontWeight: T.typography.weight.semibold,
    letterSpacing: T.typography.tracking.widest,
    textTransform: 'uppercase',
    color: isFocused ? T.colors.obs : T.colors.mist,
    pointerEvents: 'none',
    transition: 'top 200ms ease, font-size 200ms ease, color 200ms ease',
    zIndex: 1,
  };

  const inputBaseStyle = {
    width: '100%',
    border: 'none',
    borderBottom: `1px solid ${
      error ? T.colors.ember :
      valid ? T.colors.success :
      isFocused ? T.colors.obs : '#D0CEC9'
    }`,
    backgroundColor: 'transparent',
    padding: '12px 0',
    fontSize: T.typography.size.md,
    fontFamily: T.typography.fonts.body,
    color: T.colors.obs,
    outline: 'none',
    transition: 'border-color 200ms ease',
    boxSizing: 'border-box',
    paddingRight: (valid || error || icon) ? '32px' : '0',
    opacity: disabled ? 0.5 : 1,
    cursor: disabled ? 'not-allowed' : 'text',
    ...inputStyle,
  };

  return (
    <div style={wrapperStyle}>
      {label && (
        <label htmlFor={id} style={labelStyle}>
          {label}
        </label>
      )}
      <div style={{ position: 'relative' }}>
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          required={required}
          disabled={disabled}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          style={inputBaseStyle}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          {...rest}
        />
        {/* Status icon */}
        {valid && !error && (
          <span style={{ position: 'absolute', right: 0, top: '50%', transform: 'translateY(-50%)', color: T.colors.success, fontSize: '16px', pointerEvents: 'none' }}>
            ✓
          </span>
        )}
        {error && (
          <span style={{ position: 'absolute', right: 0, top: '50%', transform: 'translateY(-50%)', color: T.colors.ember, fontSize: '16px', pointerEvents: 'none' }}>
            !
          </span>
        )}
        {icon && !valid && !error && (
          <span style={{ position: 'absolute', right: 0, top: '50%', transform: 'translateY(-50%)', color: T.colors.mist, pointerEvents: 'none' }}>
            {icon}
          </span>
        )}
      </div>
      {error && (
        <p id={`${id}-error`} style={{ margin: '6px 0 0 0', fontSize: T.typography.size.xs, color: T.colors.ember, letterSpacing: T.typography.tracking.wide }}>
          {error}
        </p>
      )}
    </div>
  );
};

export default Input;
