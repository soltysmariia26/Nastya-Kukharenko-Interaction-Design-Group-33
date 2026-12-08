import { ModalShell } from './ModalShell';

export default {
  title: 'Molecules/ModalShell',
  component: ModalShell,
};

export const DarkBookDetail = () => (
  <ModalShell open theme="dark" kicker="Книга 2 • Баскетбол • НБА" title="Правильне рішення (The Right Move)">
    <p>Модальне вікно деталей книги.</p>
  </ModalShell>
);

export const LightExcerpt = () => (
  <ModalShell open theme="light" kicker="Ознайомчий фрагмент • Розділ 1" title="Вище неба — Ліз Томфорд">
    <p>Світле модальне вікно уривку.</p>
  </ModalShell>
);
