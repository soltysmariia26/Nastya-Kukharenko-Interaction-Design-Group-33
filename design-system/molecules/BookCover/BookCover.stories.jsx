import { BookCover } from './BookCover';

export default {
  title: 'Molecules/BookCover',
  component: BookCover,
};

export const Trio = () => (
  <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-end' }}>
    <BookCover title="Вище неба" author="Ліз Томфорд" image="./assets/covers/mile-high.jpg" tilt="left" />
    <BookCover title="Правильне рішення" author="Ліз Томфорд" image="./assets/covers/right-move.jpg" size="lg" tilt="center" />
    <BookCover title="Спіймана" author="Ліз Томфорд" image="./assets/covers/caught-up.jpg" tilt="right" />
  </div>
);
