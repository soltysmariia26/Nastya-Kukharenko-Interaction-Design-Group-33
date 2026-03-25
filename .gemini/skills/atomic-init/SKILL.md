---
name: atomic-init
description: "Ініціалізація Atomic Design системи. ПРАВИЛО: Побудова структури з урахуванням Storybook та токенів. Створення базових документів та ієрархії файлів."
---

# Atomic Init — старт з нуля

Ти запускаєш повний Atomic Design pipeline для нового проєкту. Твоя мета — підготувати фундамент, на якому розробники та ШІ зможуть будувати компоненти без хардкоду.

## Вхідні дані
Вхідні дані містять або опис продукту, або шлях до файлу з документацією.
Якщо даних немає — запитай: "Опиши продукт: що це, хто користувачі, які основні дії вони виконують?"

## Крок 1 — Аналіз і USER-FLOWS.md
Прочитай вхідні дані. Сформуй `docs/USER-FLOWS.md`:
```markdown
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
На основі USER-FLOWS.md виведи всі UI-елементи. Збережи у `design-system/COMPONENTS.md`:
```markdown
# Components Registry

## Atoms
| Назва | Variants | States | Де використовується | Залежності |
|-------|----------|--------|---------------------|------------|
| Button | primary, secondary | default, hover | Header, Form | None |

## Molecules
...
## Organisms
...
```
Звір з базовим переліком: Button, Input, Textarea, Select, Checkbox, Radio, Toggle, Label, Link, IconButton, Tab, BreadcrumbItem, Badge, Avatar, Tag, Icon, Divider, Skeleton, Spinner, ProgressBar, Tooltip, EmptyState, Image.

## Крок 3 — TOKENS.md
Запитай дизайнера: "Є мудборд або референс?"
Якщо є — проаналізуй. Якщо немає — запропонуй стартові значення.
Збережи у `design-system/TOKENS.md`. Додай коментарі до токенів, щоб ШІ міг розуміти "людську мову":
```markdown
# Design Tokens
## Colors
--color-primary: #0055ff /* Головний синій бренд-колір. Використовуй для запитів "зроби синім" */
--color-secondary: #e2e8f0 /* Допоміжний сірий */

## Spacing (Шкала відступів для запитів "більше/менше повітря")
--space-1: 4px
--space-2: 8px
--space-4: 16px
...
```

## Крок 4 — Файлова структура (Encapsulation)
Створи базову структуру для системи:
```bash
mkdir -p design-system/tokens
mkdir -p design-system/atoms
mkdir -p design-system/molecules
mkdir -p design-system/organisms
mkdir -p design-system/templates
mkdir -p design-system/pages
mkdir -p docs
```
- Створи `design-system/tokens/index.css` для експорту токенів.
- Створи порожній `design-system/index.js` для експорту всіх компонентів.
- Створи порожній `design-system/index.css` для імпорту CSS всіх компонентів.

## Крок 5 — Storybook Setup (SDD)
Переконайся, що проєкт готовий до Storybook-Driven Development. Якщо конфігурації немає, запропонуй або створи базову структуру для інтеграції Storybook.

## Крок 6 — Підсумок
Виведи звіт:
- Створено файли (TOKENS.md, COMPONENTS.md, USER-FLOWS.md).
- Створено папки.
- Поясни користувачу: *"Система готова. Тепер ви можете просити мене 'зробити більшим/синішим', і я буду використовувати токени."*
Наступний крок: запропонуй `/atomic-component create atom Button`.
