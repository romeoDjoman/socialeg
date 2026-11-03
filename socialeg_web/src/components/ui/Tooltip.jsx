import React, { useState } from 'react';

/**
 * Composant Tooltip léger et accessible
 */
export function Tooltip({
  children,
  content,
  position = 'top',
  delay = 200,
  className = ''
}) {
  const [visible, setVisible] = useState(false);
  const [timeoutId, setTimeoutId] = useState(null);

  if (!content) return children;

  const show = () => {
    const id = setTimeout(() => setVisible(true), delay);
    setTimeoutId(id);
  };

  const hide = () => {
    if (timeoutId) clearTimeout(timeoutId);
    setVisible(false);
  };

  return (
    <div
      className="sl-tooltip-wrapper"
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      {children}
      {visible && (
        <div
          role="tooltip"
          className={`sl-tooltip sl-tooltip--${position} ${className}`.trim()}
        >
          {content}
        </div>
      )}
    </div>
  );
}

export default Tooltip;

