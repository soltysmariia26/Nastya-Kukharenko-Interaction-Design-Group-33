import { TrackRow } from './TrackRow';

export default {
  title: 'Molecules/TrackRow',
  component: TrackRow,
};

export const States = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '480px' }}>
    <TrackRow index={1} title="Midnight Flight Over Chicago" duration="03:42" active />
    <TrackRow index={2} title="Penthouse Rain" duration="03:52" />
    <TrackRow index={3} title="Golden Summer" duration="04:40" />
  </div>
);
