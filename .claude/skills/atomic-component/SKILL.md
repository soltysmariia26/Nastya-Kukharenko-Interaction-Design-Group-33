---
name: atomic-component
description: Побудувати або відредагувати конкретний компонент (атом, молекулу, організм). Завжди читає TOKENS.md і README перед роботою. Після зміни показує залежні компоненти.
allowed-tools: Read, Write, Bash(mkdir:*), Bash(cat:*), Bash(grep:*)
argument-hint: "[create|edit|check] [atom|molecule|organism] [Назва]"
---

# Atomic Component — робота з компонентом

Ти будуєш або редагуєш конкретний компонент у дизайн-системі.

## Зона відповідальності
- `design-system/atoms/`
- `design-system/molecules/`
- `design-system/organisms/`

## ЗАБОРОНЕНО
- Хардкодити що-небудь — тільки токени з TOKENS.md
- Торкатися templates/, pages/, tokens/
- Створювати компонент якщо схожий є в COMPONENTS.md

## Вхідні дані
$ARGUMENTS:
- `create atom Button` — створити новий атом
- `create molecule FormField` — нова молекула
- `edit atom Button` — редагувати існуючий
- `check atom Button` — перевірити якість без змін

Якщо $ARGUMENTS порожній — запитай що робити.

## ПЕРЕД БУДЬ-ЯКОЮ РОБОТОЮ

1. Прочитай `design-system/TOKENS.md`
2. Прочитай `design-system/COMPONENTS.md`
3. Якщо компонент існує — прочитай його README.md
4. Якщо молекула — прочитай README всіх дочірніх атомів

## Режим: create [рівень] [Назва]

### Перевірка
Чи є вже в COMPONENTS.md? Якщо є — запитай чи точно треба новий.

### Інформація від дизайнера
Запитай якщо не зрозуміло:
- Які variants потрібні?
- Які sizes?
- Які states?
- Є референс або скріншот?

### Структура файлів

Для атому `atoms/Button/`:

**Button.jsx** — компонент з усіма props
```jsx
// Всі variants, sizes, states
// Тільки через пропси — без захардкодженої логіки зовнішнього вигляду
// PropTypes або TypeScript interface обов'язково
```

**Button.css** — тільки CSS змінні
```css
/* ТІЛЬКИ var(--token-name) */
/* Нуль значень типу 16px, #color, тощо */
```

**Button.stories.jsx** — story для КОЖНОГО variant і state
```jsx
// Primary, Secondary, Ghost, Danger, Link
// Кожен розмір: sm, md, lg
// Кожен стан: default, hover, disabled, loading
// Загальна кількість stories: [variants × sizes] + окремі states
```

**README.md** — контракт компонента
```markdown
# Button

## Props
| Prop | Type | Default | Опис |
|------|------|---------|------|

## Variants
...

## Sizes
...

## States
...

## Обмеження (що компонент НЕ робить)
- ...

## Залежності
Використовується в: [список молекул]
Використовує: [список атомів — якщо молекула]

## Приклади
\`\`\`jsx
<Button variant="primary" size="md">Зберегти</Button>
\`\`\`
```

Після створення:
- Додати запис у `design-system/COMPONENTS.md`
- Додати експорт у `design-system/index.js`

## Режим: edit [рівень] [Назва]

### Крок 1 — Прочитай що є
Прочитай всі 4 файли компонента.

### Крок 2 — Уточни завдання
Що саме треба змінити? Якщо є скріншот або референс — використай.

### Крок 3 — Оцінка впливу
```
Зміна [Компонента] вплине на:
[список залежних молекул/організмів з COMPONENTS.md]

Рекомендую перевірити в Storybook після зміни.
```

### Крок 4 — Виконання
Зміни тільки те що попросили.
Оновити README якщо змінились props або behavior.
Оновити stories якщо додались нові variants/states.

## Режим: check [рівень] [Назва]

Перевір без змін:
1. Чи всі 4 файли присутні?
2. Чи є хардкоди у .css файлі?
3. Чи stories покривають всі variants і states?
4. Чи є aria-атрибути для accessibility?
5. Чи оновлений COMPONENTS.md і index.js?

Виведи звіт:
```
Перевірка [Назва]:
✅ Всі 4 файли присутні
⚠️ Button.css: знайдено хардкод #3B82F6 (рядок 12) → замінити на --color-primary
✅ Stories: 15 stories для 5 variants × 3 sizes
⚠️ Відсутній aria-label для loading стану
✅ COMPONENTS.md: оновлено
✅ index.js: експорт є
```

## Після будь-якої роботи

```
✅ [Назва] [створено/оновлено]

Файли:
- design-system/[рівень]/[Назва]/[Назва].jsx
- design-system/[рівень]/[Назва]/[Назва].css
- design-system/[рівень]/[Назва]/[Назва].stories.jsx
- design-system/[рівень]/[Назва]/README.md

Перевір в Storybook: /[рівень]/[Назва]

Залежні компоненти для перевірки:
[список — якщо редагували існуючий]
```
