import React, { useState } from 'react';
import { Icon } from '../../atoms/Icon/Icon';
import './Header.css';

const NAV_LINKS = [
  { href: '#why', label: 'Про серію' },
  { href: '#collection', label: 'Книги та сет' },
  { href: '#atmosphere', label: 'Атмосфера' },
  { href: '#reviews', label: 'Відгуки' },
];

export function Header({ cartCount = 0, onOpenCart }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="ds-header">
      <div className="ds-header__inner">
        <a href="#top" className="ds-header__brand">
          <span className="ds-header__logo-mark" aria-hidden="true">
            <Icon name="plane" size="sm" />
          </span>
          <span className="ds-header__brand-text">
            <span className="ds-header__title">МІСТО ВІТРІВ</span>
            <span className="ds-header__subtitle">LIZ TOMFORDE • CHICAGO</span>
          </span>
        </a>

        <nav className={`ds-header__nav ${menuOpen ? 'is-open' : ''}`} aria-label="Головна навігація">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="ds-header__link"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="ds-header__actions">
          <button
            type="button"
            className="ds-header__cart-btn"
            onClick={onOpenCart}
            aria-label={`Відкрити кошик (${cartCount})`}
          >
            <Icon name="cart" size="sm" />
            <span>Кошик</span>
            <span className="ds-header__cart-count">{cartCount}</span>
          </button>

          <button
            type="button"
            className="ds-header__menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label="Меню"
          >
            <Icon name={menuOpen ? 'close' : 'menu'} size="md" />
          </button>
        </div>
      </div>
    </header>
  );
}
