import React from 'react';
import './PriceTag.css';

export function PriceTag({ price, oldPrice, meta, caption, size = 'md', className = '' }) {
  return (
    <div className={`ds-price ds-price--${size} ${className}`.trim()}>
      <div className="ds-price__row">
        <span className="ds-price__current">{price}</span>
        {meta && <span className="ds-price__meta">{meta}</span>}
      </div>
      {oldPrice && <span className="ds-price__old">{oldPrice}</span>}
      {caption && <span className="ds-price__caption">{caption}</span>}
    </div>
  );
}
