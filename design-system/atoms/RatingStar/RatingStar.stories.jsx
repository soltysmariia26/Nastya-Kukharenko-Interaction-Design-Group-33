import { RatingStar } from './RatingStar';

export default {
  title: 'Atoms/RatingStar',
  component: RatingStar,
};

export const FiveStars = () => <RatingStar rating={5} max={5} />;
export const FourStars = () => <RatingStar rating={4} max={5} />;
