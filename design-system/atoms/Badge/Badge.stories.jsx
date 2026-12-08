import { Badge } from './Badge';
import { Icon } from '../Icon/Icon';

export default {
  title: 'Atoms/Badge',
  component: Badge,
  argTypes: {
    variant: { control: 'select', options: ['glow', 'hit', 'edition', 'tag', 'benefit'] },
  },
};

export const Variants = () => (
  <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
    <Badge variant="glow">Світовий бестселер BookTok • Українське видання</Badge>
    <Badge variant="hit">Хіт продажу</Badge>
    <Badge variant="edition">Книга 2</Badge>
    <Badge variant="tag">Хокей</Badge>
    <Badge variant="benefit" icon={<Icon name="gift" size="sm" />}>Лімітований подарунковий набір</Badge>
  </div>
);
