import React from 'react';
import { Badge } from '../../atoms/Badge/Badge';
import { Button } from '../../atoms/Button/Button';
import { Icon } from '../../atoms/Icon/Icon';
import { SkylineGraphic } from '../../atoms/SkylineGraphic/SkylineGraphic';
import { BookCover } from '../../molecules/BookCover/BookCover';
import './HeroSection.css';

export function HeroSection({ books = [], onReadExcerpt }) {
  return (
    <section className="ds-hero" id="top">
      <div className="ds-hero__inner">
        <Badge variant="glow">Світовий бестселер BookTok • Українське видання</Badge>

        <h1 className="ds-hero__title">
          Історії, від яких перехоплює подих на висоті{' '}
          <span className="ds-hero__title-accent">10000 метрів</span>
        </h1>

        <p className="ds-hero__subtitle">
          Колекційна лінійка з трьох чуттєвих романів <strong>Ліз Томфорд</strong> про
          кохання, великий спорт і нічні рейси над вогнями Чикаго, що починається з головного
          хіта <span className="ds-hero__subtitle-accent">«Вище неба»</span>
        </p>

        <ul className="ds-hero__meta">
          <li className="ds-hero__meta-item">
            <Icon name="plane" size="sm" className="ds-hero__meta-icon" />
            <span>Рейс ORD → LOVE</span>
          </li>
          <li className="ds-hero__meta-item">
            <Icon name="book" size="sm" className="ds-hero__meta-icon" />
            <span>3 колекційні томи</span>
          </li>
          <li className="ds-hero__meta-item">
            <Icon name="sparkles" size="sm" className="ds-hero__meta-icon" />
            <span>Soft-touch обкладинка</span>
          </li>
        </ul>

        <div className="ds-hero__ctas">
          <a href="#collection" className="ds-btn ds-btn--primary ds-btn--lg ds-btn--pill">
            Обрати книгу або сет
          </a>
          <Button
            variant="secondary"
            size="lg"
            pill
            icon={<Icon name="feather" size="sm" />}
            onClick={onReadExcerpt}
          >
            Читати уривок
          </Button>
        </div>

        <div className="ds-hero__covers" aria-label="Книги трилогії «Місто вітрів»">
          {books.map((book, idx) => (
            <BookCover
              key={book.id}
              title={book.title}
              image={book.coverImage}
              size={idx === 1 ? 'lg' : 'md'}
              tilt={idx === 0 ? 'left' : idx === 1 ? 'center' : 'right'}
            />
          ))}
        </div>
      </div>

      <div className="ds-hero__skyline">
        <SkylineGraphic />
      </div>
    </section>
  );
}
