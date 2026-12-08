import React from 'react';
import './Badge.css';

export function Badge({ children, variant = 'tag', icon = null, className = '' }) {
  return (
    <span className={`ds-badge ds-badge--${variant} ${className}`.trim()}>
      <span className="ds-badge__text">{children}</span>
      {icon && <span className="ds-badge__icon">{icon}</span>}
    </span>
  );
}
