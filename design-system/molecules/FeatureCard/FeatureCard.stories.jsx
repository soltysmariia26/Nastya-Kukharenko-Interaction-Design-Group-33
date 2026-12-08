import { FeatureCard } from './FeatureCard';

export default {
  title: 'Molecules/FeatureCard',
  component: FeatureCard,
};

export const Default = () => (
  <FeatureCard
    icon="flame"
    title="Хімія на межі можливого"
    description="Улюблені книжкові тропи: від ненависті до кохання, фейкові стосунки, вимушене співжиття та зворушлива лінія батька-одинака."
  />
);
