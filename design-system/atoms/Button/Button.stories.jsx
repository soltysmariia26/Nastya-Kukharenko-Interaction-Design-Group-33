import { Button } from './Button';
import { Icon } from '../Icon/Icon';

export default {
  title: 'Atoms/Button',
  component: Button,
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'outline', 'ghost'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    disabled: { control: 'boolean' },
    loading: { control: 'boolean' },
  },
};

export const Variants = () => (
  <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
    <Button variant="primary">Обрати книгу або сет</Button>
    <Button variant="secondary" icon={<Icon name="feather" size="sm" />}>Читати уривок</Button>
    <Button variant="outline">Детальніше</Button>
    <Button variant="ghost">Закрити</Button>
  </div>
);

export const States = () => (
  <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
    <Button variant="primary">Default</Button>
    <Button variant="primary" disabled>Disabled</Button>
    <Button variant="primary" loading>Loading</Button>
  </div>
);
