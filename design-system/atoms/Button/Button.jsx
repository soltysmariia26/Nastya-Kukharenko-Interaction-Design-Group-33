import React from 'react';
import './Button.css';

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  pill = false,
  fullWidth = false,
  disabled = false,
  loading = false,
  icon = null,
  className = '',
  type = 'button',
  ...rest
}) {
  return (
    <button
      type={type}
      className={[
        'ds-btn',
        `ds-btn--${variant}`,
        `ds-btn--${size}`,
        pill ? 'ds-btn--pill' : '',
        fullWidth ? 'ds-btn--full' : '',
        loading ? 'ds-btn--loading' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading && <span className="ds-btn__spinner" aria-hidden="true" />}
      {!loading && icon && <span className="ds-btn__icon">{icon}</span>}
      <span className="ds-btn__label">{children}</span>
    </button>
  );
}
