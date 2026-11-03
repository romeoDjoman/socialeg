import React from 'react';

/**
 * Composant Badge pour les statuts juridiques, types d'actes et indicateurs
 */
export function Badge({
  children,
  variant = 'neutral',
  size = 'md',
  dot = false,
  icon: Icon,
  className = '',
  ...props
}) {
  return (
    <span
      className={`sl-badge sl-badge--${variant} sl-badge--${size} ${className}`.trim()}
      {...props}
    >
      {dot && <span className="sl-badge__dot" aria-hidden="true" />}
      {Icon && <Icon size={size === 'sm' ? 12 : 14} className="sl-badge__icon" />}
      <span className="sl-badge__label">{children}</span>
    </span>
  );
}

export default Badge;

