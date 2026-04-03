---
name: atomic-component
description: Побудувати або відредагувати конкретний компонент (атом, молекулу, організм). Завжди читає TOKENS.md і README перед роботою. Після зміни показує залежні компоненти.
allowed-tools: Read, Write, Bash(mkdir:*), Bash(cat:*), Bash(grep:*)
argument-hint: "[create|edit|check] [atom|molecule|organism] [Name]"
---

<!-- HYBRID LANGUAGE: Section headers, mode labels, and step titles are in English for token efficiency.
     Prose and detailed rules remain in Ukrainian for semantic precision.
     Maintain this split in future iterations. -->

# Atomic Component — робота з компонентом

Ти будуєш або редагуєш конкретний компонент у дизайн-системі.

## Scope
- `design-system/atoms/`
- `design-system/molecules/`
- `design-system/organisms/`

## GOLDEN RULES
1. **Storybook-First (SDD):** При edit — зміни спочатку в `stories.jsx`, потім в `jsx/css`.
2. **Bottom-Up Cascade:** Якщо просять змінити Організм → спочатку перевір: це властивість Токену? → Атому? → Молекули? Змінюй на найнижчому рівні.
3. **Prop Propagation:** Новий стан атому прокидається через пропси зверху вниз. Жодного хардкоду стилів атому всередині організму.
4. **Interactivity Plan:** Якщо є інтерактивність (dropdown, toggle, modal) — відразу плануй: `stories play()`, `main.js` handler, HTML в організмах де компонент живе.
5. **Import Contract:** SVG та іконки — це атоми. Вони мають бути JS-константами (`export const chevronIcon = \`...\``) і використовуватись через `import`. Inline SVG рядок у будь-якому файлі за межами самого атому — це порушення, не стилістичний вибір.

## FORBIDDEN
- Хардкодити що-небудь — тільки токени з TOKENS.md
- Торкатися templates/, pages/, tokens/
- Створювати компонент якщо схожий є в COMPONENTS.md
- Вставляти inline SVG/markup якщо відповідний атом вже існує — використовуй `import`

## HUMAN LANGUAGE TRANSLATOR
Якщо користувач формулює запит "по-людськи":
- **"Зроби більшим/меншим"** → знайди поточний токен (напр. `--text-md`), перейди на наступний крок шкали (`--text-lg` / `--text-sm`).
- **"Додай повітря / стисни"** → перейди на більший / менший `--space-*`.
- **"Зроби [колір]"** → знайди в `TOKENS.md` семантичний колір (`--color-primary`, `--color-danger` тощо).
- **"Округли / зроби гостріше"** → перейди по шкалі `--radius-*`.

ЗАВЖДИ запитуй: *"Зробити це глобально (змінити сам токен) чи локально (новий variant компонента)?"*

## Input
$ARGUMENTS:
- `create atom Button` — створити новий атом
- `create molecule FormField` — нова молекула
- `edit atom Button` — редагувати існуючий
- `check atom Button` — перевірити якість без змін

Якщо $ARGUMENTS порожній — запитай що робити.

## BEFORE ANY WORK

1. Прочитай `design-system/TOKENS.md`
2. Прочитай `design-system/COMPONENTS.md`
3. Якщо компонент існує — прочитай його README.md
4. Якщо молекула — прочитай README всіх дочірніх атомів

## Mode: create [level] [Name]

### Check
Чи є вже в COMPONENTS.md? Якщо є — запитай чи точно треба новий.

### Designer Input
Запитай якщо не зрозуміло:
- Які variants потрібні?
- Які sizes?
- Які states?
- Є референс або скріншот?

### File Structure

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
- Додати запис у `design-system/COMPONENTS.md` (з колонкою Залежності)
- Додати експорт у `design-system/index.js`: `export * from './[level]/[Name]/[Name]';`
- Додати імпорт у `design-system/index.css`: `@import "./[level]/[Name]/[Name].css";`

## Mode: edit [level] [Name]

### Step 1 — Read current state
Прочитай всі 4 файли компонента.
Якщо Молекула/Організм — прочитай README вкладених атомів.

### Step 2 — Bottom-Up check
Якщо змінюється Молекула або Організм:
1. Чи це властивість Токену? → змінюй токен через `/atomic-token`
2. Чи це властивість Атому? → змінюй Атом, зміна прокинеться вгору
3. Тільки якщо це специфіка саме цього рівня — змінюй тут.

### Step 2b — Grep for inline duplicates (ОБОВ'ЯЗКОВО перед виконанням)
Перед будь-якими змінами — знайди приховані залежності, яких нема в COMPONENTS.md:

1. Визнач ключовий рядок атому що змінюється (SVG path, унікальний клас, фрагмент markup).
2. Виконай grep по всьому `design-system/`:
   ```
   grep -r "[ключовий рядок]" design-system/ --include="*.js" --include="*.jsx" --include="*.html"
   ```
3. Будь-який файл що містить цей рядок **не через import** — прихований залежний. Він має бути оновлений у тому ж проході.

> COMPONENTS.md описує архітектуру. grep описує реальність. Обидва — обов'язкові.

### Step 3 — Clarify task
Що саме треба змінити? Якщо є скріншот або референс — використай.

### Step 4 — Storybook-First
Внеси зміни СПОЧАТКУ у `[Name].stories.jsx` — додай або оновити story для нового стану/варіанту.
Тільки після цього — зміни в `[Name].jsx` і `[Name].css`.

### Step 5 — Impact assessment
```
Зміна [Компонента] вплине на:
[список залежних молекул/організмів з COMPONENTS.md]

Рекомендую перевірити в Storybook після зміни.
```

### Step 6 — Execute
Зміни тільки те що попросили.
Оновити README якщо змінились props або behavior.

## Mode: check [level] [Name]

Перевір без змін:
1. Чи всі 4 файли присутні?
2. Чи є хардкоди у .css файлі?
3. Чи stories покривають всі variants і states?
4. Чи є aria-атрибути для accessibility?
5. Чи оновлений COMPONENTS.md і index.js?
6. Чи немає inline SVG/markup у файлах-споживачах що дублює цей атом? (grep по ключовому рядку атому)

Виведи звіт:
```
Перевірка [Назва]:
✅ Всі 4 файли присутні
⚠️ Button.css: знайдено хардкод #3B82F6 (рядок 12) → замінити на --color-primary
✅ Stories: 15 stories для 5 variants × 3 sizes
⚠️ Відсутній aria-label для loading стану
✅ COMPONENTS.md: оновлено
✅ index.js: експорт є
⚠️ SiteHeader.stories.js:47 містить inline копію SVG — має імпортувати IconChevron.js
```

## After Any Work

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
