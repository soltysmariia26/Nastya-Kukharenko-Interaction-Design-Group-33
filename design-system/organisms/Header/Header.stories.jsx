import { Header } from './Header';

export default {
  title: 'Organisms/Header',
  component: Header,
};

export const Default = () => <Header cartCount={0} />;
export const WithCartItems = () => <Header cartCount={2} />;
