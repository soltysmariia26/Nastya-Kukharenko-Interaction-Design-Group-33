# Atomic Design System — Project Rules

## Доступні команди
- `/atomic-init` — запустити з нуля (нема нічого)
- `/atomic-audit` — є прототип, треба витягнути систему
- `/atomic-refactor` — є живий сайт, рефакторинг під систему
- `/atomic-token` — робота тільки з токенами (додати, змінити)
- `/atomic-component` — робота з конкретним компонентом

## Правила які діють ЗАВЖДИ

### Заборонено
- Хардкодити кольори, відступи, шрифти — тільки CSS змінні з tokens/
- Створювати компонент якщо схожий вже є в COMPONENTS.md
- Редагувати файли за межами вказаної папки
- Додавати токени без явної вказівки дизайнера
- Вигадувати значення (padding: 13px, radius: 7px)

### При відсутньому токені
НЕ вигадувати. Написати:
"Потрібен токен для [що]. Є: [--token-a: Xpx] і [--token-b: Ypx]. Який використати?"

### Структура проєкту
```
design-system/
├── TOKENS.md
├── COMPONENTS.md
├── AGENT-RULES.md
├── tokens/
│   ├── colors.css
│   ├── spacing.css
│   ├── typography.css
│   ├── shape.css
│   ├── motion.css
│   └── index.css
├── atoms/
├── molecules/
├── organisms/
├── templates/
├── pages/
└── index.js
```

### При створенні компонента — завжди 4 файли
1. `ComponentName.jsx`
2. `ComponentName.css` (тільки токени)
3. `ComponentName.stories.jsx`
4. `README.md` (props, стани, обмеження, залежності)
