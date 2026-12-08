import { Icon, ICON_NAMES } from './Icon';

export default {
  title: 'Atoms/Icon',
  component: Icon,
  argTypes: {
    name: { control: 'select', options: ICON_NAMES },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
  },
};

export const AllIcons = () => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', padding: '16px' }}>
    {ICON_NAMES.map((name) => (
      <div key={name} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Icon name={name} size="md" />
        <span>{name}</span>
      </div>
    ))}
  </div>
);

export const Sizes = () => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
    <Icon name="plane" size="sm" />
    <Icon name="plane" size="md" />
    <Icon name="plane" size="lg" />
  </div>
);
