---
name: atomic-audit
description: Є готовий прототип або сайт — витягни з нього дизайн-систему. Знайди всі компоненти, хардкоди, style drift і сформуй TOKENS.md + COMPONENTS.md.
allowed-tools: Read, Write, Glob, Grep, Bash(find:*), Bash(cat:*)
argument-hint: "[path to codebase, or leave empty for current directory]"
---

<!-- HYBRID LANGUAGE: Section headers, mode labels, and step titles are in English for token efficiency.
     Prose and detailed rules remain in Ukrainian for semantic precision.
     Maintain this split in future iterations. -->

# Atomic Audit — екстракція системи з існуючого коду

Ти аналізуєш існуючий код і витягуєш з нього дизайн-систему.

## Input
$ARGUMENTS — шлях до папки. Якщо порожній — використовуй поточну директорію.

## Step 1 — File Scan

Знайди всі CSS/SCSS/JSX/TSX/HTML файли:
```bash
find $ARGUMENTS -type f \( -name "*.css" -o -name "*.scss" -o -name "*.jsx" -o -name "*.tsx" \) | head -50
```

Прочитай їх. Збери повний список.

## Step 2 — Hardcode Extraction (TOKENS-DRAFT)

Знайди в коді:

**Colors** — всі hex, rgb(), rgba(), hsl():
```bash
grep -rh "#[0-9a-fA-F]\{3,6\}\|rgb(\|rgba(\|hsl(" $ARGUMENTS --include="*.css" --include="*.scss" --include="*.jsx" --include="*.tsx" | sort | uniq -c | sort -rn | head -50
```

**Spacing** — значення padding/margin/gap:
```bash
grep -rh "padding:\|margin:\|gap:" $ARGUMENTS --include="*.css" --include="*.scss" | grep -o "[0-9]*px" | sort | uniq -c | sort -rn
```

**Border-radius**:
```bash
grep -rh "border-radius:" $ARGUMENTS --include="*.css" --include="*.scss" | grep -o "[0-9]*px" | sort | uniq -c | sort -rn
```

**Font-size**:
```bash
grep -rh "font-size:" $ARGUMENTS --include="*.css" --include="*.scss" | sort | uniq -c | sort -rn
```

Знайди **style drift** — однакові елементи з різними стилями.

## Step 3 — Component Inventory

Знайди всі UI-елементи що повторюються 2+ рази.
Класифікуй: атом / молекула / організм.

Звір з базовим переліком:
Button, Input, Textarea, Select, Checkbox, Radio, Toggle, Label,
Link, IconButton, Tab, BreadcrumbItem, Badge, Avatar, Tag, Icon,
Divider, Skeleton, Spinner, ProgressBar, Tooltip, EmptyState, Image

## Step 4 — Generate System Files

### design-system/TOKENS.md
Запропонуй токени на основі знайдених хардкодів.
Для кожного: CSS змінна + знайдені значення + де використовується.
Запитай користувача щодо семантики (напр., "Який з цих 5 відтінків синього зробити головним --color-primary?").

### design-system/COMPONENTS.md
Таблиця компонентів:
| Назва | Рівень | Поточні variants | Хардкоди для заміни | Де використовується | Залежності |

## Step 5 — Issues Report

Збережи у `docs/AUDIT-REPORT.md`:
```markdown
# Audit Report

## Style Drift (різні значення для одного й того ж)
| Що | Знайдені значення | Рекомендований токен |

## Топ-10 хардкодів для термінової заміни
| Значення | Кількість входжень | Файли |

## Відсутні компоненти (є в базовому переліку але нема в коді)
- [список]

## Storybook-First Refactoring Plan
Рекомендована послідовність:
1. Спочатку токени (colors.css, spacing.css)
2. Атоми з найбільшою кількістю входжень
3. Молекули
4. Сторінки
```

## Step 6 — Summary

```
✅ Audit завершено

Знайдено:
- [N] унікальних кольорів → [N] токенів
- [N] spacing значень → [N] токенів
- [N] компонентів ([N] атомів, [N] молекул, [N] організмів)
- [N] місць style drift

Файли збережено:
- design-system/TOKENS.md
- design-system/COMPONENTS.md
- docs/AUDIT-REPORT.md

Наступний крок:
Переглянь TOKENS.md, скоригуй значення якщо потрібно,
потім запусти /atomic-refactor для поступового рефакторингу
```
