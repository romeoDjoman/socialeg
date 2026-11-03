import React from 'react';

/**
 * Composant Input accessible et stylisé pour Socialeg Web
 */
export const Input = React.forwardRef(function Input(
  {
    type = 'text',
    value,
    defaultValue,
    onChange,
    onClear,
    placeholder,
    icon: Icon,
    trailingElement,
    error,
    helperText,
    disabled = false,
    className = '',
    size = 'md',
    autoFocus = false,
    ...props
  },
  ref
) {
  const hasValue = value !== undefined ? Boolean(value) : false;

  return (
    <div className={`sl-input-wrapper sl-input-wrapper--${size} ${error ? 'sl-input-wrapper--error' : ''} ${disabled ? 'sl-input-wrapper--disabled' : ''} ${className}`.trim()}>
      {Icon && (
        <span className="sl-input__leading-icon" aria-hidden="true">
          <Icon size={size === 'sm' ? 14 : size === 'lg' ? 18 : 16} />
        </span>
      )}

      <input
        ref={ref}
        type={type}
        value={value}
        defaultValue={defaultValue}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        autoFocus={autoFocus}
        className="sl-input__field"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? 'input-error' : helperText ? 'input-helper' : undefined}
        {...props}
      />

      {trailingElement && (
        <span className="sl-input__trailing">{trailingElement}</span>
      )}

      {error && (
        <span id="input-error" className="sl-input__error-msg" role="alert">
          {error}
        </span>
      )}

      {!error && helperText && (
        <span id="input-helper" className="sl-input__helper-text">
          {helperText}
        </span>
      )}
    </div>
  );
});

export default Input;

