import { CartDrawer } from './CartDrawer';

export default {
  title: 'Organisms/CartDrawer',
  component: CartDrawer,
};

export const Empty = () => <CartDrawer open items={[]} />;
export const Filled = () => (
  <CartDrawer
    open
    items={[
      { id: 'mile-high', title: 'Вище неба (Mile High)', price: 440, qty: 1 },
      { id: 'boxset', title: 'Колекційний бокс-сет: Уся трилогія', price: 1190, qty: 1 },
    ]}
  />
);
