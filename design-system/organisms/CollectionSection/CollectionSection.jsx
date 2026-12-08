import React from 'react';
import { Badge } from '../../atoms/Badge/Badge';
import { Button } from '../../atoms/Button/Button';
import { Icon } from '../../atoms/Icon/Icon';
import { PriceTag } from '../../atoms/PriceTag/PriceTag';
import { BookCard } from '../../molecules/BookCard/BookCard';
import './CollectionSection.css';

const BOXSET_PERKS = [
  '3 книги в твердій палітурці',
  'Закладка-квиток Chicago–Anywhere',
  'Тематичний стікерпак «Windy City»',
  'Безкоштовна доставка Новою Поштою',
];

export function CollectionSection({ books = [], onBookDetails, onAddBook, onAddBoxSet }) {
  return (
    <section className="ds-collection" id="collection">
      <div className="ds-collection__inner">
        <div className="ds-collection__header">
          <div>
            <p className="ds-section-kicker">Колекція «Місто вітрів»</p>
            <h2 className="ds-section-title">Оберіть свою історію або всю серію</h2>
          </div>
          <p className="ds-collection__note">
            Замовляйте окремі томи або заощаджуйте на повному подарунковому бокс-сеті.
            Безкоштовна доставка Новою Поштою від 1 000 грн.
          </p>
        </div>

        <div className="ds-collection__grid">
          {books.map((book) => (
            <BookCard
              key={book.id}
              {...book}
              onDetails={() => onBookDetails?.(book)}
              onAddToCart={() => onAddBook?.(book)}
            />
          ))}
        </div>

        <article className="ds-boxset">
          <div className="ds-boxset__visual">
            <Badge variant="benefit">Вигода 10%+ • подарунок</Badge>
            <div className="ds-boxset__spines" aria-hidden="true">
              <span className="ds-boxset__spine ds-boxset__spine--1">Вище неба</span>
              <span className="ds-boxset__spine ds-boxset__spine--2">Правильне рішення</span>
              <span className="ds-boxset__spine ds-boxset__spine--3">Спіймана</span>
            </div>
          </div>

          <div className="ds-boxset__pill">
            <Badge variant="benefit" icon={<Icon name="gift" size="sm" />}>
              Лімітований подарунковий набір
            </Badge>
          </div>

          <h3 className="ds-boxset__title">
            Колекційний бокс-сет: Уся трилогія{' '}
            <span className="ds-boxset__title-accent">«Місто вітрів»</span>
          </h3>

          <p className="ds-boxset__subtitle">
            Ідеальний подарунок для себе або близької людини. У фірмовому футлярі з
            рожево-лавандовим тисненням ви отримаєте всі три романи серії та ексклюзивні
            колекційні бонуси, недоступні окремо:
          </p>

          <ul className="ds-boxset__perks">
            {BOXSET_PERKS.map((perk) => (
              <li key={perk} className="ds-boxset__perk">
                <span className="ds-boxset__check" aria-hidden="true">
                  <Icon name="check" size="sm" />
                </span>
                <span>{perk}</span>
              </li>
            ))}
          </ul>

          <div className="ds-boxset__footer">
            <PriceTag
              price="1 190 грн"
              oldPrice="1 320 грн"
              caption="Безкоштовна доставка включена у вартість"
              size="lg"
            />
            <Button variant="primary" size="lg" onClick={onAddBoxSet}>
              ЗАМОВИТИ БОКС-СЕТ
            </Button>
          </div>
        </article>
      </div>
    </section>
  );
}
