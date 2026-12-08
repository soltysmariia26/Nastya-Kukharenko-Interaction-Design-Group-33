import React from 'react';
import './SkylineGraphic.css';

export const SKYLINE_SVG_PATH =
  'M0 120V88h28V54h34v34h20V38h42v50h18V66h36v22h24V18h46v70h16V48h34v40h22V28h40v60h20V58h36v30h24V12h50v76h18V46h32v42h22V62h38v26h20V32h44v56h24V52h34v36h22V24h46v64h20V60h34v28h24V40h42v48h18V68h36v20h28v32H0Z';

export function SkylineGraphic({ className = '' }) {
  return (
    <svg
      className={`ds-skyline ${className}`.trim()}
      viewBox="0 0 986 120"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d={SKYLINE_SVG_PATH} fill="currentColor" />
    </svg>
  );
}
