import React from 'react';
import { RatingStar } from '../../atoms/RatingStar/RatingStar';
import { Divider } from '../../atoms/Divider/Divider';
import './ReviewCard.css';

export function ReviewCard({ quote, author, initial, avatarTone = '1', rating = 5, className = '' }) {
  return (
    <article className={`ds-review-card ${className}`.trim()}>
      <div className="ds-review-card__stars">
        <RatingStar rating={rating} />
      </div>
      <blockquote className="ds-review-card__quote">{quote}</blockquote>
      <Divider tone="light" className="ds-review-card__divider" />
      <footer className="ds-review-card__author">
        <span className={`ds-review-card__avatar ds-review-card__avatar--${avatarTone}`} aria-hidden="true">
          {initial}
        </span>
        <span className="ds-review-card__name">{author}</span>
      </footer>
    </article>
  );
}
