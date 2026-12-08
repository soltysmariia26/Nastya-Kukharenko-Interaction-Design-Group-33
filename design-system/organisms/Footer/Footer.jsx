import React from 'react';
import './Footer.css';

export function Footer() {
  return (
    <footer className="ds-footer">
      <div className="ds-footer__inner">
        <div>
          <p className="ds-footer__brand">МІСТО ВІТРІВ • LIZ TOMFORDE</p>
          <p className="ds-footer__sub">Офіційне українське колекційне видання трилогії</p>
        </div>
        <p className="ds-footer__copy">© 2026 Windy City Books Ukraine. Усі права захищено.</p>
      </div>
    </footer>
  );
}
