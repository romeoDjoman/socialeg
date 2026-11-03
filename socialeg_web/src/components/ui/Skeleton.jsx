import React from 'react';

/**
 * Composant Skeleton pour les états de chargement (shimmer effect)
 */
export function Skeleton({
  width,
  height,
  borderRadius = 'var(--sl-radius-md, 8px)',
  className = '',
  style = {},
  ...props
}) {
  return (
    <div
      className={`sl-skeleton ${className}`.trim()}
      style={{
        width: width !== undefined ? width : '100%',
        height: height !== undefined ? height : '16px',
        borderRadius,
        ...style
      }}
      aria-hidden="true"
      {...props}
    />
  );
}

export default Skeleton;

