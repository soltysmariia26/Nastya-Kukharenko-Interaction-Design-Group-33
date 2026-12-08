import React from 'react';
import { Icon } from '../Icon/Icon';
import './RatingStar.css';

export function RatingStar({ rating = 5, max = 5, className = '' }) {
  return (
    <div
      className={`ds-rating-stars ${className}`.trim()}
      role="img"
      aria-label={`Оцінка ${rating} з ${max}`}
    >
      {Array.from({ length: max }, (_, idx) => (
        <span
          key={idx}
          className={`ds-rating-stars__item ${idx < rating ? 'is-filled' : ''}`}
        >
          <Icon name="star" size="sm" filled={idx < rating} />
        </span>
      ))}
    </div>
  );
}
