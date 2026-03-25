---
name: atomic-init
description: Запустити Atomic Design систему з нуля. Використовуй коли немає ні прототипу ні дизайну — тільки ідея або опис продукту.
allowed-tools: Read, Write, Bash(mkdir:*), Bash(ls:*), Bash(cat:*)
argument-hint: "[опис продукту або шлях до документації]"
---

# Atomic Init — старт з нуля

Ти запускаєш повний Atomic Design pipeline для нового проєкту.

## Вхідні дані
$ARGUMENTS містить або опис продукту, або шлях до файлу з документацією.

Якщо $ARGUMENTS порожній — запитай:
"Опиши продукт: що це, хто користувачі, які основні дії вони виконують?"

## Крок 1 — Аналіз і USER-FLOWS.md

Прочитай вхідні дані. Сформуй `docs/USER-FLOWS.md`:

```
# User Flows

## [Назва флоу]
- Старт: [звідки]
- Кроки: [1→2→3]
- Кінець: [результат]
- Тригери переходу: [що запускає наступний крок]

## Екрани
### [Назва екрану]
- Мета: [що тут відбувається]
- Дії користувача: [що він може робити]
- Дані: [що показується / вводиться]
- Стани: loading / empty / filled / error / success
```

## Крок 2 — COMPONENTS.md (інвентаризація)

На основі USER-FLOWS.md виведи всі UI-елементи.
Збережи у `design-system/COMPONENTS.md`:

```markdown
# Components Registry

## Atoms
| Назва | Variants | States | Де використовується |
|-------|----------|--------|---------------------|
| Button | primary,secondary,ghost,danger | default,hover,disabled,loading | скрізь |
...

## Molecules
...

## Organisms
...
```

Звір з базовим переліком атомів. Додай відсутні але потрібні.
Базовий перелік: Button, Input, Textarea, Select, Checkbox, Radio,
Toggle, Label, Link, IconButton, Tab, BreadcrumbItem, Badge,
Avatar, Tag, Icon, Divider, Skeleton, Spinner, ProgressBar,
Tooltip, EmptyState, Image

## Крок 3 — TOKENS.md

Запитай дизайнера: "Є мудборд або референс? Якщо є — прикріпи зображення або посилання."

Якщо є — проаналізуй і витягни токени.
Якщо немає — запропонуй стартові значення на основі типу продукту.

Збережи у `design-system/TOKENS.md`:

```markdown
# Design Tokens

## Colors
--color-primary: #[hex]       /* основний бренд-колір */
--color-secondary: #[hex]
--color-success: #[hex]
--color-warning: #[hex]
--color-danger: #[hex]
--color-neutral-50: #[hex]    /* найсвітліший */
...
--color-neutral-900: #[hex]   /* найтемніший */
--color-bg-page: #[hex]
--color-bg-card: #[hex]
--color-text-primary: #[hex]
--color-text-secondary: #[hex]

## Spacing
--space-1: 4px
--space-2: 8px
--space-3: 12px
--space-4: 16px
--space-6: 24px
--space-8: 32px
--space-12: 48px
--space-16: 64px

## Grid
--grid-cols-desktop: 12
--grid-gutter-desktop: 24px
--grid-margin-desktop: 40px
--grid-cols-tablet: 8
--grid-gutter-tablet: 20px
--grid-margin-tablet: 24px
--grid-cols-mobile: 4
--grid-gutter-mobile: 16px
--grid-margin-mobile: 16px
--container-max: 1280px

## Typography
--font-sans: [назва шрифту], sans-serif
--font-mono: [назва], monospace
--text-xs: 11px
--text-sm: 13px
--text-md: 15px
--text-lg: 17px
--text-xl: 20px
--text-2xl: 24px
--text-3xl: 30px
--weight-regular: 400
--weight-medium: 500
--weight-semibold: 600
--leading-tight: 1.25
--leading-base: 1.5
--leading-relaxed: 1.7

## Shape
--radius-sm: 4px
--radius-md: 8px
--radius-lg: 12px
--radius-xl: 16px
--radius-full: 9999px
--border-thin: 0.5px
--border-base: 1px
--border-medium: 2px
--shadow-sm: 0 1px 3px rgba(0,0,0,.08)
--shadow-md: 0 4px 12px rgba(0,0,0,.10)
--shadow-lg: 0 8px 24px rgba(0,0,0,.12)

## Motion
--duration-instant: 80ms
--duration-fast: 150ms
--duration-base: 200ms
--duration-slow: 300ms
--ease-default: cubic-bezier(.4,0,.2,1)
--ease-out: cubic-bezier(0,0,.2,1)
--ease-in: cubic-bezier(.4,0,1,1)
--ease-spring: cubic-bezier(.34,1.56,.64,1)
```

## Крок 4 — Файлова структура

Створи всі папки:
```bash
mkdir -p design-system/tokens
mkdir -p design-system/atoms
mkdir -p design-system/molecules
mkdir -p design-system/organisms
mkdir -p design-system/templates
mkdir -p design-system/pages
mkdir -p docs
```

Створи `design-system/tokens/index.css` який імпортує всі файли токенів.
Створи порожній `design-system/index.js` для експортів компонентів.

## Крок 5 — Підсумок

Виведи:
```
✅ Atomic Design система ініціалізована

Створено:
- docs/USER-FLOWS.md ([N] флоу, [N] екранів)
- design-system/TOKENS.md ([N] токенів)
- design-system/COMPONENTS.md ([N] атомів, [N] молекул, [N] організмів)
- design-system/tokens/ (структура)

Наступний крок:
/atomic-component Button — побудувати перший атом
```
