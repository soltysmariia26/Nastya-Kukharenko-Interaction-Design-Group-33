import React from 'react';
import { FeatureCard } from '../../molecules/FeatureCard/FeatureCard';
import './WhySection.css';

const FEATURES = [
  {
    icon: 'flame',
    accent: 'pink',
    title: 'Хімія на межі можливого',
    description:
      'Улюблені книжкові тропи: від ненависті до кохання, фейкові стосунки, вимушене співжиття та зворушлива лінія батька-одинака.',
  },
  {
    icon: 'building',
    accent: 'lavender',
    title: 'Атмосфера Чикаго та спорту',
    description:
      'Ревіння стадіонів НХЛ, НБА та бейсбольної ліги, напруга вирішальних матчів і нічні рейси приватним джетом над вогнями мегаполіса.',
  },
  {
    icon: 'gem',
    accent: 'pink',
    title: 'Колекційне видання',
    description:
      'Тверда палітурка з матовою soft-touch ламінацією, фольгованим тисненням, ілюстрованими форзацами та дизайнерською закладкою в кожній книзі.',
  },
  {
    icon: 'heart',
    accent: 'lavender',
    title: 'Глибока психологія героїв',
    description:
      'Сильні, самодостатні жіночі персонажі та чоловіки, які вчаться довіряти, долати внутрішні страхи й кохати по-справжньому.',
  },
];

export function WhySection() {
  return (
    <section className="ds-why" id="why">
      <div className="ds-why__inner">
        <p className="ds-section-kicker ds-why__kicker">Феномен сучасної романтики</p>
        <h2 className="ds-section-title ds-why__title">
          Чому трилогія «Місто вітрів» підкорила світ
        </h2>
        <div className="ds-why__grid">
          {FEATURES.map((feat) => (
            <FeatureCard key={feat.title} {...feat} />
          ))}
        </div>
      </div>
    </section>
  );
}
