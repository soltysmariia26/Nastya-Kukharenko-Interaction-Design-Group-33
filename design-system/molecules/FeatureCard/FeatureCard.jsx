import React from 'react';
import { Icon } from '../../atoms/Icon/Icon';
import './FeatureCard.css';

export function FeatureCard({ icon, title, description, accent = 'pink', className = '' }) {
  return (
    <article className={`ds-feature-card ${className}`.trim()}>
      <header className="ds-feature-card__header">
        <span className={`ds-feature-card__icon ds-feature-card__icon--${accent}`}>
          <Icon name={icon} size="md" />
        </span>
        <h3 className="ds-feature-card__title">{title}</h3>
      </header>
      <p className="ds-feature-card__desc">{description}</p>
    </article>
  );
}
