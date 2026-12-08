import React from 'react';
import { Icon } from '../../atoms/Icon/Icon';
import './ModalShell.css';

export function ModalShell({
  open = false,
  theme = 'dark',
  kicker,
  title,
  onClose,
  children,
  footer,
}) {
  if (!open) return null;
  return (
    <div className="ds-modal-backdrop" role="dialog" aria-modal="true" aria-label={title}>
      <div className={`ds-modal ds-modal--${theme}`}>
        <button
          type="button"
          className="ds-modal__close"
          onClick={onClose}
          aria-label="Закрити вікно"
        >
          <Icon name="close" size="sm" />
        </button>
        {kicker && <p className="ds-modal__kicker">{kicker}</p>}
        {title && <h2 className="ds-modal__title">{title}</h2>}
        <div className="ds-modal__body">{children}</div>
        {footer && <div className="ds-modal__footer">{footer}</div>}
      </div>
    </div>
  );
}
