import { PriceTag } from './PriceTag';

export default {
  title: 'Atoms/PriceTag',
  component: PriceTag,
  argTypes: {
    size: { control: 'select', options: ['md', 'lg'] },
  },
};

export const Regular = () => <PriceTag price="440 грн" meta="• Тверда палітурка" />;
export const BoxSetSale = () => (
  <PriceTag
    price="1 190 грн"
    oldPrice="1 320 грн"
    caption="Безкоштовна доставка включена у вартість"
    size="lg"
  />
);
