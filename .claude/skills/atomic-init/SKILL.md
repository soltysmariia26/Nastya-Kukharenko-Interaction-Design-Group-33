---
name: atomic-init
description: Запустити Atomic Design систему з нуля. Використовуй коли немає ні прототипу ні дизайну — тільки ідея або опис продукту.
allowed-tools: Read, Write, Bash(mkdir:*), Bash(ls:*), Bash(cat:*)
argument-hint: "[product description or path to docs]"
---

<!-- HYBRID LANGUAGE: Section headers, mode labels, and step titles are in English for token efficiency.
     Prose and detailed rules remain in Ukrainian for semantic precision.
     Maintain this split in future iterations. -->

# Atomic Init — старт з нуля

Ти запускаєш повний Atomic Design pipeline для нового проєкту.

## Input
$ARGUMENTS містить або опис продукту, або шлях до файлу з документацією.

Якщо $ARGUMENTS порожній — запитай:
"Опиши продукт: що це, хто користувачі, які основні дії вони виконують?"

## Step 1 — Analysis & USER-FLOWS.md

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

## Step 2 — COMPONENTS.md (inventory)

На основі USER-FLOWS.md виведи всі UI-елементи.
Збережи у `design-system/COMPONENTS.md`:

```markdown
# Components Registry

## Atoms
| Назва | Variants | States | Де використовується | Залежності |
|-------|----------|--------|---------------------|------------|
| Button | primary,secondary,ghost,danger | default,hover,disabled,loading | скрізь | None |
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

## Step 3 — TOKENS.md

Запитай дизайнера: "Є мудборд або референс? Якщо є — прикріпи зображення або посилання."

Якщо є — проаналізуй і витягни токени.
Якщо немає — запропонуй стартові значення на основі типу продукту.

Збережи у `design-system/TOKENS.md`.
**ВАЖЛИВО:** Додавай AI-readable коментарі до кожного токену — щоб ШІ розумів "людську мову" в майбутніх запитах:

```markdown
# Design Tokens

## Colors
--color-primary: #[hex]       /* Головний бренд-колір. Використовуй для запитів "зроби синім/фірмовим" */
--color-secondary: #[hex]     /* Допоміжний колір для менш важливих елементів */
--color-success: #[hex]       /* Зелений. Використовуй для "успіх", "підтверджено", "активно" */
--color-warning: #[hex]       /* Жовтий/помаранчевий. Для попереджень */
--color-danger: #[hex]        /* Червоний. Для "видалити", "помилка", "деструктивна дія" */
--color-neutral-50: #[hex]    /* Найсвітліший нейтральний — фони, підложки */
...
--color-neutral-900: #[hex]   /* Найтемніший — основний текст */
--color-bg-page: #[hex]       /* Фон сторінки */
--color-bg-card: #[hex]       /* Фон карток і панелей */
--color-text-primary: #[hex]  /* Основний текст */
--color-text-secondary: #[hex] /* Допоміжний текст, підписи, плейсхолдери */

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

## Step 4 — File Structure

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
Створи порожній `design-system/index.js` для JS-експортів компонентів.
Створи порожній `design-system/index.css` для CSS-імпортів компонентів.

## Step 5 — Summary

Виведи:
```
✅ Atomic Design система ініціалізована

Створено:
- docs/USER-FLOWS.md ([N] флоу, [N] екранів)
- design-system/TOKENS.md ([N] токенів)
- design-system/COMPONENTS.md ([N] атомів, [N] молекул, [N] організмів)
- design-system/tokens/ (структура)

Наступний крок:
/atomic-component create atom Button — побудувати перший атом
```
