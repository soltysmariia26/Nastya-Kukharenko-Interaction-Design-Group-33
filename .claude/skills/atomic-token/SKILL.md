---
name: atomic-token
description: Робота з design tokens — додати новий токен, змінити існуючий, додати breakpoint. Завжди оцінює вплив перед зміною.
allowed-tools: Read, Write, Grep, Bash(find:*), Bash(cat:*)
argument-hint: "[add|change|breakpoint|show] [token-name] [value]"
---

<!-- HYBRID LANGUAGE: Section headers, mode labels, and step titles are in English for token efficiency.
     Prose and detailed rules remain in Ukrainian for semantic precision.
     Maintain this split in future iterations. -->

# Atomic Token — управління токенами

Ти керуєш design tokens. Зона відповідальності: тільки `design-system/tokens/` і `design-system/TOKENS.md`.

## FORBIDDEN
- Торкатися компонентів, сторінок, логіки
- Додавати токени самостійно без явної вказівки
- Змінювати значення без оцінки впливу

## HUMAN LANGUAGE TRANSLATOR
- **"Зроби темнішим/світлішим"** → перемістись по шкалі кольорів (`blue-500` → `blue-600` / `blue-400`).
- **"Збільш відступи"** → перемістись по шкалі `--space-*` на один крок вгору.
- **"Округли більше"** → перемістись по шкалі `--radius-*` на один крок вгору.

## Input
$ARGUMENTS:
- `add radius 20px` — додати новий токен радіусу
- `add color #6366F1 accent` — додати колір
- `change primary #4F46E5` — змінити існуючий токен
- `breakpoint wide 1920px` — додати breakpoint
- `show` — показати всі поточні токени

## Mode: show

Прочитай TOKENS.md і виведи всі токени згрупованими по категоріях.

## Mode: add [category] [value] [name]

### Step 1 — Check necessity
Переглянь існуючі токени цієї категорії.
Чи є вже схожий токен?

Якщо є схожий:
```
⚠️ Схожий токен вже існує:
--radius-xl: 16px (найближчий до твого 20px)

Варіанти:
1. Використати --radius-xl (16px)
2. Додати --radius-2xl: 20px як новий токен
3. Змінити --radius-xl на 20px (вплине на [N] компонентів)

Що обираємо?
```

### Step 2 — Usage assessment
Запитай: "Де планується використовувати цей токен?"

### Step 3 — Execute (after confirmation)
1. Додати в `tokens/[category].css` у правильне місце шкали
2. Додати в `TOKENS.md` з AI-readable коментарем
3. Вивести: що додано, де використовувати

## Mode: change [token-name] [new-value]

### Step 1 — Impact analysis
Знайди всі місця де токен використовується:
```bash
grep -rn "[token-name]" design-system/ src/ --include="*.css" --include="*.jsx" --include="*.tsx"
```

Виведи:
```
Токен --[назва]: [старе значення] → [нове значення]

Використовується в [N] місцях:
- design-system/atoms/Button/Button.css (рядки 12, 34)
- design-system/molecules/FormField/FormField.css (рядок 8)
- ...

Це ЛОКАЛЬНА зміна (1-3 компоненти) ✅
або
Це ШИРОКА зміна ([N] компонентів) ⚠️ — рекомендую переглянути Storybook після
```

### Step 2 — Confirmation
Чекай "так" від дизайнера.

### Step 3 — Visual regression (mandatory)
Знайди найпростіший Атом, який використовує цей токен (наприклад, якщо змінив радіус — перевір `Button`).
Проаналізуй його код та всі Storybook-стани (default, hover, disabled, loading).
Виведи:
```
Зміна токену --[назва] вплине на [N] компонентів.
Найпростіший Атом: [Назва] — перевір Storybook перед мержем.
Потенційна регресія: [так/ні — і чому]
```
Якщо потенційна регресія є — зупинись і запитай підтвердження.

### Step 4 — Execute
Змінити тільки значення в `tokens/[category].css` і `TOKENS.md`.
Компоненти не чіпати — вони підхоплять нове значення через CSS змінну автоматично.

## Mode: breakpoint [name] [size]

Це ШИРОКА зміна — обов'язковий двокроковий підхід.

### Step 1 — Analysis
Знайди всі `@media` запити і `max-width` у коді.
Покажи що зміниться.

Запитай що саме змінюється на новому breakpoint:
```
Для wide (≥1920px) — що саме інакше?
- container-max: __ px (зараз 1280px)
- grid-margin: __ px
- grid-gutter: __ px
- font sizes: змінюються? (так/ні)
- компоненти: змінюються? (так/ні)
```

### Step 2 — Confirm plan

### Step 3 — Execute
Додати @media блок у `tokens/spacing.css`.
Оновити TOKENS.md.
Компоненти і шрифти — тільки якщо явно вказано.

## After Any Change

```
✅ Токен оновлено

Змінено:
- tokens/[file].css
- TOKENS.md

Компоненти де зміна відобразиться автоматично:
[список — якщо є]

Перевір в Storybook після змін.
```
