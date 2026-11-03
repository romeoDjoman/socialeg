import React from 'react';

/**
 * Composant Kbd pour l'affichage visuel des touches de raccourci clavier
 * Détecte la plateforme (macOS vs Windows/Linux) et affiche le symbole adapté.
 */
export function Kbd({ children, className = '', ...props }) {
  return (
    <kbd className={`sl-kbd ${className}`.trim()} {...props}>
      {children}
    </kbd>
  );
}

/**
 * Affiche une combinaison de touches (ex: ['⌘', 'K'] sur Mac ou ['Ctrl', 'K'] sur Windows)
 */
export function KbdCombo({ keys = [], className = '' }) {
  const isMac = typeof window !== 'undefined' && /Mac|iPod|iPhone|iPad/.test(navigator.platform);

  const formatKey = (key) => {
    if (key === 'CMD' || key === 'COMMAND' || key === '⌘') {
      return isMac ? '⌘' : 'Ctrl';
    }
    if (key === 'ALT' || key === 'OPTION' || key === '⌥') {
      return isMac ? '⌥' : 'Alt';
    }
    if (key === 'SHIFT' || key === '⇧') {
      return isMac ? '⇧' : 'Shift';
    }
    return key;
  };

  return (
    <span className={`sl-kbd-combo ${className}`.trim()}>
      {keys.map((k, idx) => (
        <React.Fragment key={idx}>
          <kbd className="sl-kbd">{formatKey(k)}</kbd>
          {idx < keys.length - 1 && <span className="sl-kbd-separator">+</span>}
        </React.Fragment>
      ))}
    </span>
  );
}

export default Kbd;

