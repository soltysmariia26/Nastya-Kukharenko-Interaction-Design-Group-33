import React from 'react';
import './Divider.css';

export function Divider({ orientation = 'horizontal', tone = 'default', className = '' }) {
  return (
    <hr
      className={`ds-divider ds-divider--${orientation} ds-divider--${tone} ${className}`.trim()}
    />
  );
}
