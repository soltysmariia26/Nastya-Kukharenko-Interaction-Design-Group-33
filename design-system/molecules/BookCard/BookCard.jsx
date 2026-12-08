import React from 'react';
import { Badge } from '../../atoms/Badge/Badge';
import { Button } from '../../atoms/Button/Button';
import { Icon } from '../../atoms/Icon/Icon';
import { PriceTag } from '../../atoms/PriceTag/PriceTag';
import { BookCover } from '../BookCover/BookCover';
import './BookCard.css';

export function BookCard({
  badge,
  badgeVariant = 'edition',
  coverImage,
  title,
  originalTitle,
  heroes,
  tags = [],
  description,
  price,
  binding = '• Тверда палітурка',
  inStock = true,
  onDetails,
  onAddToCart,
}) {
  return (
    <article className="ds-book-card">
      <div className="ds-book-card__showcase">
        {badge && (
          <div className="ds-book-card__badge">
            <Badge variant={badgeVariant}>{badge}</Badge>
          </div>
        )}
        <BookCover title={title} image={coverImage} size="sm" />
      </div>

      <div className="ds-book-card__body">
        <div className="ds-book-card__tags">
          {tags.map((tag) => (
            <Badge key={tag} variant="tag">
              {tag}
            </Badge>
          ))}
        </div>

        <h3 className="ds-book-card__title">
          {title} <span className="ds-book-card__original">{originalTitle}</span>
        </h3>
        <p className="ds-book-card__heroes">{heroes}</p>
        <p className="ds-book-card__desc">{description}</p>
      </div>

      <div className="ds-book-card__footer">
        <PriceTag price={price} meta={binding} />
        <span className="ds-book-card__stock">
          {inStock ? 'В наявності' : 'Очікується'}
        </span>
        <div className="ds-book-card__actions">
          <Button variant="outline" size="sm" onClick={onDetails}>
            Детальніше
          </Button>
          <Button
            variant="primary"
            size="sm"
            icon={<Icon name="plus" size="sm" />}
            onClick={onAddToCart}
            disabled={!inStock}
          >
            В кошик
          </Button>
        </div>
      </div>
    </article>
  );
}
