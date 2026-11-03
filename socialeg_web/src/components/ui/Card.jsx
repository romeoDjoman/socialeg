import React from 'react';

/**
 * Composant Card pour les conteneurs de contenu, blocs de codes et fiches
 */
export function Card({
  children,
  interactive = false,
  onClick,
  className = '',
  variant = 'default',
  ...props
}) {
  return (
    <div
      className={`sl-card sl-card--${variant} ${interactive ? 'sl-card--interactive' : ''} ${className}`.trim()}
      onClick={interactive ? onClick : undefined}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      onKeyDown={
        interactive
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick && onClick(e);
              }
            }
          : undefined
      }
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className = '', ...props }) {
  return <div className={`sl-card__header ${className}`.trim()} {...props}>{children}</div>;
}

export function CardTitle({ children, className = '', as: Component = 'h3', ...props }) {
  return <Component className={`sl-card__title ${className}`.trim()} {...props}>{children}</Component>;
}

export function CardDescription({ children, className = '', ...props }) {
  return <p className={`sl-card__description ${className}`.trim()} {...props}>{children}</p>;
}

export function CardContent({ children, className = '', ...props }) {
  return <div className={`sl-card__content ${className}`.trim()} {...props}>{children}</div>;
}

export function CardFooter({ children, className = '', ...props }) {
  return <div className={`sl-card__footer ${className}`.trim()} {...props}>{children}</div>;
}

export default Card;

