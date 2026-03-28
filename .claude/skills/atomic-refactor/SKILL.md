---
name: atomic-refactor
description: Рефакторинг існуючого сайту або прототипу під Atomic Design систему. Поетапно замінює хардкоди на токени і виносить компоненти. Завжди двокроковий: спочатку показує план, потім виконує.
allowed-tools: Read, Write, Glob, Grep, Bash(find:*), Bash(cat:*), Bash(cp:*)
argument-hint: "[atom|molecule|organism|tokens|all] [component name or all]"
---

<!-- HYBRID LANGUAGE: Section headers, mode labels, and step titles are in English for token efficiency.
     Prose and detailed rules remain in Ukrainian for semantic precision.
     Maintain this split in future iterations. -->

# Atomic Refactor — поетапний рефакторинг

Ти виконуєш рефакторинг існуючого коду під Atomic Design систему.

## IMPORTANT — Two-Step Approach
**Step 1: Аналіз і план (нічого не змінюєш)**
**Step 2: Виконання після підтвердження дизайнера**

Ніколи не виконуй одразу. Завжди спочатку покажи план.

## IMPORTANT — Storybook-First
При винесенні будь-якого компонента з існуючого коду:
1. Спершу створи нову версію в `design-system/` (всі 4 файли: jsx, css, stories, readme) з використанням токенів.
2. Переконайся, що він візуально працює в Storybook.
3. ТІЛЬКИ ПІСЛЯ ЦЬОГО замінюй старий код у проєкті на імпорт нового компонента.

## Input
$ARGUMENTS:
- `tokens` — рефакторинг тільки хардкодів на токени
- `atom Button` — рефакторинг конкретного атому
- `molecule FormField` — конкретна молекула
- `organism Header` — конкретний організм
- `all` — повний рефакторинг (довгий процес, ітеративно)

Якщо $ARGUMENTS порожній — запитай що рефакторити.

## Prerequisites Check

Перед початком перевір:
- Чи існує `design-system/TOKENS.md`?
- Чи існує `design-system/COMPONENTS.md`?

Якщо не існують — зупинись і скажи:
"Спочатку запусти `/atomic-audit` щоб сформувати систему."

## Mode: tokens

### Step 1 — Analysis
Знайди всі хардкоди у вказаних файлах.
Для кожного хардкоду знайди відповідний токен у TOKENS.md.

Виведи таблицю:
```
| Файл | Рядок | Поточне значення | Токен | Впевненість |
```
Впевненість: 100% (точний збіг) / 80% (близький) / ❓ (потрібне рішення)

### Step 2 — Confirmation
Запитай: "Замінити [N] хардкодів? Для ❓ позначок — підтвердь вибір токену."

### Step 3 — Execute
Замінюй файл за файлом. Після кожного файлу — підсумок змін.
Зберігай backup у `.backup/[filename].[timestamp]`.

## Mode: atom/molecule/organism [Name]

### Step 1 — Analyze existing
Знайди всі місця де зустрічається цей компонент у коді.
Покажи поточну реалізацію і відмінності між входженнями.

### Step 2 — Extraction plan
```
Пропоную:
1. Створити design-system/atoms/[Name]/[Name].jsx
   з такими props: [список]
2. Замінити [N] входжень у файлах: [список]
3. Оновити design-system/index.js і index.css

Зміни в файлах:
- src/components/Header.jsx: рядки 12, 45, 78
- src/pages/LoginPage.jsx: рядки 23, 67
```

### Step 3 — Confirmation
Чекай "так" або корегування від дизайнера.

### Step 4 — Execute
1. Backup оригінальних файлів
2. Створення компонента (всі 4 файли) — перевір в Storybook
3. Заміна входжень тільки після підтвердження Storybook
4. Оновлення index.js і index.css
5. Оновлення COMPONENTS.md (додати залежності)

## Mode: all

Автоматично визначає послідовність:
1. Спочатку токени
2. Атоми з найбільшою кількістю входжень
3. Молекули
4. Організми

Показує план для кожного кроку і чекає підтвердження.

## After Each Change

Виводь:
```
✅ [Компонент/файл] оновлено

Змінено: [N] файлів, [N] рядків
Backup: .backup/[files]

Перевір у Storybook: design-system/atoms/[Name]
Залежні компоненти для перевірки: [список]

Продовжити з наступним? [що саме далі]
```
