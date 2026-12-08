import { BookCard } from './BookCard';

export default {
  title: 'Molecules/BookCard',
  component: BookCard,
};

export const MileHigh = () => (
  <BookCard
    badge="Хіт продажу"
    badgeVariant="hit"
    coverImage="./assets/covers/mile-high.jpg"
    title="Вище неба"
    originalTitle="(Mile High)"
    heroes="Зандерс та Стіві"
    tags={['Хокей', 'Віндер і плейбой', 'Приватний джет']}
    description="Він — головний бунтар і зірка хокейного клубу Чикаго, який не вірить у серйозні стосунки. Вона — нова бортпровідниця командного літака."
    price="440 грн"
    binding="• Тверда палітурка"
    inStock
  />
);
