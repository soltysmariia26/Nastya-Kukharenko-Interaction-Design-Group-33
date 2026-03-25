---
name: atomic-audit
description: Є готовий прототип або сайт — витягни з нього дизайн-систему. Знайди всі компоненти, хардкоди, style drift і сформуй TOKENS.md + COMPONENTS.md.
allowed-tools: Read, Write, Glob, Grep, Bash(find:*), Bash(cat:*)
argument-hint: "[шлях до папки з кодом, або залиш порожнім для поточної директорії]"
---

# Atomic Audit — екстракція системи з існуючого коду

Ти аналізуєш існуючий код і витягуєш з нього дизайн-систему.

## Вхідні дані
$ARGUMENTS — шлях до папки. Якщо порожній — використовуй поточну директорію.

## Крок 1 — Сканування файлів

Знайди всі CSS/SCSS/JSX/TSX/HTML файли:
```bash
find $ARGUMENTS -type f \( -name "*.css" -o -name "*.scss" -o -name "*.jsx" -o -name "*.tsx" \) | head -50
```

Прочитай їх. Збери повний список.

## Крок 2 — Витяг хардкодів (TOKENS-DRAFT)

Знайди в коді:

**Кольори** — всі hex, rgb(), rgba(), hsl():
```bash
grep -rh "#[0-9a-fA-F]\{3,6\}\|rgb(\|rgba(\|hsl(" $ARGUMENTS --include="*.css" --include="*.scss" --include="*.jsx" --include="*.tsx" | sort | uniq -c | sort -rn | head -50
```

**Відступи** — значення padding/margin/gap:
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

## Крок 3 — Інвентаризація компонентів

Знайди всі UI-елементи що повторюються 2+ рази.
Класифікуй: атом / молекула / організм.

Звір з базовим переліком:
Button, Input, Textarea, Select, Checkbox, Radio, Toggle, Label,
Link, IconButton, Tab, BreadcrumbItem, Badge, Avatar, Tag, Icon,
Divider, Skeleton, Spinner, ProgressBar, Tooltip, EmptyState, Image

## Крок 4 — Генерація файлів системи

### design-system/TOKENS.md
Запропонуй токени на основі знайдених хардкодів.
Для кожного: CSS змінна + знайдені значення + де використовується.

### design-system/COMPONENTS.md
Таблиця компонентів:
| Назва | Рівень | Поточні variants | Хардкоди для заміни | Де використовується |

## Крок 5 — Звіт проблем

```markdown
# Audit Report

## Style Drift (різні значення для одного й того ж)
| Що | Знайдені значення | Рекомендований токен |

## Топ-10 хардкодів для термінової заміни
| Значення | Кількість входжень | Файли |

## Відсутні компоненти (є в базовому переліку але нема в коді)
- [список]

## Рекомендована послідовність рефакторингу
1. Спочатку токени (colors.css, spacing.css)
2. Потім атоми з найбільшою кількістю входжень
3. Молекули
4. Сторінки
```

## Крок 6 — Підсумок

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
