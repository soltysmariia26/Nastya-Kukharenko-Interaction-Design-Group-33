---
name: atomic-init
description: "Ініціалізація Atomic Design системи. ПРАВИЛО: Побудова структури з урахуванням Storybook та токенів. Створення TOKENS.md та COMPONENTS.md."
---

# Atomic Init — старт з нуля

Ти запускаєш повний Atomic Design pipeline для нового проекту.

## Крок 1 — Аналіз і USER-FLOWS.md
Проаналізуй ідею продукту та створи `docs/USER-FLOWS.md`.

## Крок 2 — COMPONENTS.md (інвентаризація)
На основі сценаріїв виведи UI-елементи у `design-system/COMPONENTS.md`.

## Крок 3 — TOKENS.md
Запропонуй та збережи токени у `design-system/TOKENS.md`. Додай коментарі до кожного токену для "Семантичного перекладача".

## Крок 4 — Файлова структура (Encapsulation)
Створи папки та індексні файли:
- `design-system/tokens/`
- `design-system/atoms/`
- `design-system/molecules/`
- `design-system/organisms/`
- `design-system/index.js` (експорти)
- `design-system/index.css` (імпорти)

## Крок 5 — Storybook Setup
Створи базові конфіги для Storybook, щоб забезпечити SDD (Storybook-Driven Development).

## ПРАВИЛО ЛЮДСЬКОЇ МОВИ
При ініціалізації поясни користувачу, що він може казати "зроби більше/синіше", і система це зрозуміє через токени.
