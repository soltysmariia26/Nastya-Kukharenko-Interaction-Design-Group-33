import React from 'react';
import './TrackRow.css';

export function TrackRow({ index, title, duration, active = false, onSelect }) {
  return (
    <button
      type="button"
      className={`ds-track-row ${active ? 'is-active' : ''}`}
      onClick={onSelect}
      aria-pressed={active}
    >
      <span className="ds-track-row__left">
        <span className="ds-track-row__num">{index}</span>
        <span className="ds-track-row__title">{title}</span>
      </span>
      <span className="ds-track-row__duration">{duration}</span>
    </button>
  );
}
