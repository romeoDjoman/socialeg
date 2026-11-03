import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

/**
 * Composant Modal accessible avec backdrop-blur et gestion du clavier (Escape)
 */
export function Modal({
  isOpen,
  onClose,
  title,
  description,
  children,
  maxWidth = '560px',
  closeOnClickOutside = true,
  closeOnEscape = true,
  showCloseButton = true,
  className = '',
  footer
}) {
  const modalRef = useRef(null);
  const previousActiveElement = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    // Sauvegarde de l'élément actif pour restauration au démontage
    previousActiveElement.current = document.activeElement;

    const handleKeyDown = (e) => {
      if (closeOnEscape && e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    // Focus sur la modale
    if (modalRef.current) {
      modalRef.current.focus();
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
      if (previousActiveElement.current && previousActiveElement.current.focus) {
        previousActiveElement.current.focus();
      }
    };
  }, [isOpen, closeOnEscape, onClose]);

  if (!isOpen) return null;

  const handleOverlayClick = (e) => {
    if (closeOnClickOutside && e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="sl-modal-overlay"
      onClick={handleOverlayClick}
      role="presentation"
    >
      <div
        ref={modalRef}
        className={`sl-modal-container ${className}`.trim()}
        style={{ maxWidth }}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? 'sl-modal-title' : undefined}
        aria-describedby={description ? 'sl-modal-desc' : undefined}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
      >
        {(title || showCloseButton) && (
          <div className="sl-modal-header">
            <div className="sl-modal-header-text">
              {title && <h2 id="sl-modal-title" className="sl-modal-title">{title}</h2>}
              {description && <p id="sl-modal-desc" className="sl-modal-description">{description}</p>}
            </div>
            {showCloseButton && (
              <button
                type="button"
                className="sl-modal-close-btn"
                onClick={onClose}
                aria-label="Fermer la boîte de dialogue (Échap)"
                title="Fermer (Échap)"
              >
                <X size={18} />
              </button>
            )}
          </div>
        )}

        <div className="sl-modal-body">{children}</div>

        {footer && <div className="sl-modal-footer">{footer}</div>}
      </div>
    </div>
  );
}

export default Modal;

