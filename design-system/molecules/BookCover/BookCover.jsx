import React from 'react';
import './BookCover.css';

export function BookCover({
  title,
  author = 'Ліз Томфорд',
  image,
  size = 'md',
  tilt = 'none',
  className = '',
}) {
  return (
    <div className={`ds-book-cover ds-book-cover--${size} ds-book-cover--tilt-${tilt} ${className}`.trim()}>
      <img src={image} alt={`Обкладинка книги «${title}» — ${author}`} className="ds-book-cover__img" loading="lazy" />
      <div className="ds-book-cover__scrim" aria-hidden="true" />
      <div className="ds-book-cover__spine" aria-hidden="true" />
      <div className="ds-book-cover__overlay">
        <span className="ds-book-cover__title">{title}</span>
        <span className="ds-book-cover__author">{author}</span>
      </div>
    </div>
  );
}
