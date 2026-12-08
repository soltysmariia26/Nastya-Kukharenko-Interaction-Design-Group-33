import React, { useState } from 'react';
import { Icon } from '../../atoms/Icon/Icon';
import { TrackRow } from '../../molecules/TrackRow/TrackRow';
import './AtmosphereSection.css';

const ROUTE_STEPS = [
  {
    num: 1,
    title: 'Почніть із «Вище неба» (Mile High)',
    desc: 'Знайомство зі всесвітом: приватні перельоти, хокейна пристрасть та перша зустріч із героями майбутніх томів.',
  },
  {
    num: 2,
    title: 'Продовжуйте з «Правильним рішенням» (The Right Move)',
    desc: 'Історія Раяна — брата найкращої подруги Стіві. Більш повільний, глибокий і неймовірно ніжний slow-burn.',
  },
  {
    num: 3,
    title: 'Завершуйте трилогію з «Спіймана» (Caught Up)',
    desc: 'Тепла літня історія найкращого друга Зандерса, яка об’єднує всіх улюблених героїв разом.',
  },
];

const DEFAULT_TRACKS = [
  {
    id: 1,
    bookLabel: 'Для книги «Вище неба»',
    title: 'Midnight Flight Over Chicago',
    mood: 'Чуттєвий нічний R&B та шум турбін',
    duration: '03:42',
  },
  {
    id: 2,
    bookLabel: 'Для книги «Правильне рішення»',
    title: 'Penthouse Rain',
    mood: 'Тепле електричне піаніно та дощ над містом',
    duration: '03:52',
  },
  {
    id: 3,
    bookLabel: 'Для книги «Спіймана»',
    title: 'Golden Summer',
    mood: 'Сонячний інді-поп уздовж набережної Мічигану',
    duration: '04:40',
  },
];

export function AtmosphereSection({ tracks = DEFAULT_TRACKS }) {
  const [activeId, setActiveId] = useState(tracks[0].id);
  const [isPlaying, setIsPlaying] = useState(false);
  const activeTrack = tracks.find((t) => t.id === activeId) || tracks[0];

  return (
    <section className="ds-atmosphere" id="atmosphere">
      <div className="ds-atmosphere__inner">
        <p className="ds-atmosphere__kicker">Путівник читача</p>
        <h2 className="ds-atmosphere__title">
          Як зануритись в атмосферу{' '}
          <span className="ds-atmosphere__title-accent">«Міста вітрів»</span>
        </h2>
        <p className="ds-atmosphere__subtitle">
          Ми створили особливий ритуал читання, щоб кожна сторінка звучала як саундтрек
          нічного польоту над озером Мічиган.
        </p>

        <article className="ds-route-card">
          <header className="ds-route-card__header">
            <span className="ds-route-card__icon" aria-hidden="true">
              <Icon name="route" size="md" />
            </span>
            <h3 className="ds-route-card__title">Рекомендований маршрут читання</h3>
          </header>
          <ol className="ds-route-card__list">
            {ROUTE_STEPS.map((step) => (
              <li key={step.num} className="ds-route-card__item">
                <span className="ds-route-card__num">{step.num}</span>
                <div>
                  <h4 className="ds-route-card__step-title">{step.title}</h4>
                  <p className="ds-route-card__step-desc">{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </article>

        <aside className="ds-tip-banner">
          <span className="ds-tip-banner__icon" aria-hidden="true">
            <Icon name="coffee" size="md" />
          </span>
          <div>
            <p className="ds-tip-banner__kicker">Порада для ідеального вечора</p>
            <p className="ds-tip-banner__headline">
              Увімкніть приглушене світло, заваріть вишнево-мигдальний чай і переведіть телефон у «Авіарежим»
            </p>
            <p className="ds-tip-banner__sub">
              Використовуйте колекційну закладку-квиток, щоб відмічати улюблені цитати.
            </p>
          </div>
        </aside>

        <article className="ds-player">
          <div className="ds-player__top">
            <div>
              <p className="ds-player__kicker">Офіційний вайб-плейлист</p>
              <h3 className="ds-player__title">Саундтрек трилогії</h3>
            </div>
            <div className="ds-player__dots" aria-hidden="true">
              <span className="ds-player__dot ds-player__dot--pink" />
              <span className="ds-player__dot ds-player__dot--lavender" />
              <span className="ds-player__dot ds-player__dot--gold" />
            </div>
          </div>

          <div className="ds-player__now">
            <button
              type="button"
              className="ds-player__play-btn"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? 'Пауза' : 'Відтворити трек'}
            >
              <Icon name={isPlaying ? 'pause' : 'play'} size="md" filled />
            </button>

            <div className="ds-player__meta">
              <p className="ds-player__book">{activeTrack.bookLabel}</p>
              <p className="ds-player__track">{activeTrack.title}</p>
              <p className="ds-player__mood">{activeTrack.mood}</p>
            </div>

            <div className="ds-player__progress-wrap">
              <div className="ds-player__progress-bar">
                <span className="ds-player__progress-fill" />
              </div>
              <div className="ds-player__times">
                <span>00:13</span>
                <span>{activeTrack.duration}</span>
              </div>
            </div>
          </div>

          <div className="ds-player__tracks">
            {tracks.map((track) => (
              <TrackRow
                key={track.id}
                index={track.id}
                title={track.title}
                duration={track.duration}
                active={track.id === activeId}
                onSelect={() => setActiveId(track.id)}
              />
            ))}
          </div>
        </article>

        <p className="ds-atmosphere__caption">
          Натисніть Play, щоб увімкнути атмосферний ембієнт під час перегляду сторінки
        </p>
      </div>
    </section>
  );
}
