# Atomic Design + Vibe Coding — Claude Code Plugin

П'ять команд які перетворюють Claude Code на повноцінний
інструмент для побудови і підтримки Atomic Design систем.

---

## Встановлення

```bash
git clone [цей репо] atomic-design-plugin
cd atomic-design-plugin
chmod +x install.sh
./install.sh
```

Скрипт запитає: глобально (всі проєкти) чи локально (поточний проєкт).

---

## Команди

### `/atomic-init [опис продукту]`
**Коли:** починаєш з нуля, нема нічого.

Що робить:
- Аналізує опис і формує USER-FLOWS.md
- Інвентаризує всі потрібні компоненти → COMPONENTS.md
- Генерує стартові токени (або витягує з мудборду) → TOKENS.md
- Створює повну файлову структуру

```
/atomic-init SaaS дашборд для аналітики, B2B, основні дії: перегляд метрик, управління командою
```

---

### `/atomic-audit [шлях до коду]`
**Коли:** є готовий прототип або сайт, треба навести лад.

Що робить:
- Сканує весь код
- Знаходить всі хардкоди (кольори, відступи, радіуси)
- Виявляє style drift
- Генерує TOKENS.md + COMPONENTS.md з того що є
- Дає звіт з топ-10 проблем

```
/atomic-audit ./src
```

---

### `/atomic-refactor [що рефакторити]`
**Коли:** є система (після audit), треба поступово переводити код на неї.

Завжди двокроковий: спочатку показує план, потім виконує.
Робить backup перед кожною зміною.

```
/atomic-refactor tokens          — спочатку замінити хардкоди
/atomic-refactor atom Button     — винести конкретний компонент
/atomic-refactor all             — повний рефакторинг поетапно
```

---

### `/atomic-token [дія] [токен] [значення]`
**Коли:** треба додати або змінити токен.

Завжди оцінює вплив. Для масштабних змін — двокроковий підхід.

```
/atomic-token add radius 20px
/atomic-token change primary #4F46E5
/atomic-token breakpoint wide 1920px
/atomic-token show
```

---

### `/atomic-component [дія] [рівень] [Назва]`
**Коли:** будуєш або редагуєш конкретний компонент.

Завжди читає TOKENS.md і README перед роботою.
При редагуванні — виконує grep для пошуку inline дублікатів атому перед змінами (COMPONENTS.md описує архітектуру, grep описує реальність).
Після зміни показує залежні компоненти для перевірки.

```
/atomic-component create atom Button
/atomic-component create molecule FormField
/atomic-component edit atom Button
/atomic-component check atom Button
```

---

## Типовий workflow

### Новий проєкт
```
/atomic-init [опис]
→ переглянь і скоригуй TOKENS.md
/atomic-component create atom Button
/atomic-component create atom Input
/atomic-component create molecule FormField
...
```

### Існуючий прототип
```
/atomic-audit ./src
→ переглянь звіт
/atomic-refactor tokens
→ затверди план
/atomic-refactor atom Button
...
```

### Зміна дизайну
```
/atomic-token change primary #новий-колір
→ всі компоненти підхоплять автоматично
```

---

## Структура файлів після встановлення

```
~/.claude/skills/          (глобально)
├── atomic-init/SKILL.md
├── atomic-audit/SKILL.md
├── atomic-refactor/SKILL.md
├── atomic-token/SKILL.md
└── atomic-component/SKILL.md
```

або

```
.claude/skills/            (локально в проєкті)
└── ...
```

---

## Сумісність

Працює у будь-якому середовищі з Claude Code:
- Claude Code CLI (`claude` в терміналі)
- Cursor (через Claude Code інтеграцію)
- VS Code (через розширення)
- Windsurf, Zed та інші IDE з підтримкою Claude Code

---

Зроблено на основі Atomic Design фреймворку.
