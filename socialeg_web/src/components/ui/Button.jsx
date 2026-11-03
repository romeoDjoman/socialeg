import React from 'react';

/**
 * Composant Bouton réutilisable pour Socialeg Web
 * Gère les variantes graphiques, tailles, icônes, états de chargement et accessibilité clavier.
 */
export const Button = React.forwardRef(function Button(
  {
    children,
    variant = 'primary',
    size = 'md',
    icon: Icon,
    iconPosition = 'left',
    disabled = false,
    loading = false,
    className = '',
    onClick,
    type = 'button',
    title,
    'aria-label': ariaLabel,
    ...props
  },
  ref
) {
  const baseClass = 'sl-btn';
  const variantClass = `sl-btn--${variant}`;
  const sizeClass = `sl-btn--${size}`;
  const loadingClass = loading ? 'sl-btn--loading' : '';
  const disabledClass = disabled || loading ? 'sl-btn--disabled' : '';

  const handleClick = (e) => {
    if (disabled || loading) {
      e.preventDefault();
      return;
    }
    if (onClick) onClick(e);
  };

  return (
    <button
      ref={ref}
      type={type}
      className={`${baseClass} ${variantClass} ${sizeClass} ${loadingClass} ${disabledClass} ${className}`.trim()}
      onClick={handleClick}
      disabled={disabled || loading}
      aria-disabled={disabled || loading}
      aria-busy={loading}
      aria-label={ariaLabel || title}
      title={title}
      {...props}
    >
      {loading && (
        <span className="sl-btn__spinner" aria-hidden="true">
          <svg className="sl-spinner-icon" viewBox="0 0 24 24" fill="none">
            <circle
              className="sl-spinner-track"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="3"
            />
            <path
              className="sl-spinner-head"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        </span>
      )}

      {Icon && iconPosition === 'left' && !loading && (
        <Icon size={size === 'sm' ? 14 : size === 'lg' ? 18 : 16} className="sl-btn__icon sl-btn__icon--left" />
      )}

      {children && <span className="sl-btn__text">{children}</span>}

      {Icon && iconPosition === 'right' && !loading && (
        <Icon size={size === 'sm' ? 14 : size === 'lg' ? 18 : 16} className="sl-btn__icon sl-btn__icon--right" />
      )}
    </button>
  );
});

export default Button;

