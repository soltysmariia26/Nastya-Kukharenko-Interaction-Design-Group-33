import React from 'react';
import { ReviewCard } from '../../molecules/ReviewCard/ReviewCard';
import './ReviewsSection.css';

export function ReviewsSection({ reviews = [] }) {
  return (
    <section className="ds-reviews" id="reviews">
      <div className="ds-reviews__inner">
        <p className="ds-section-kicker ds-reviews__kicker">Відгуки читачок</p>
        <h2 className="ds-section-title ds-reviews__title">
          Що кажуть ті, хто вже побував у Чикаго
        </h2>
        <div className="ds-reviews__grid">
          {reviews.map((review) => (
            <ReviewCard key={review.author} {...review} />
          ))}
        </div>
      </div>
    </section>
  );
}
