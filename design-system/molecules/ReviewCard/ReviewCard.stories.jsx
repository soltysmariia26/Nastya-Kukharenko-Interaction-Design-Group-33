import { ReviewCard } from './ReviewCard';

export default {
  title: 'Molecules/ReviewCard',
  component: ReviewCard,
};

export const Default = () => (
  <ReviewCard
    quote="«Проковтнула \"Вище неба\" за дві ночі! Хімія між Зандерсом і Стіві просто електризує повітря. А якість українського видання — окреме задоволення: обкладинку не хочеться випускати з рук.»"
    author="Анастасія Ковальчук"
    initial="А"
    avatarTone="1"
  />
);
