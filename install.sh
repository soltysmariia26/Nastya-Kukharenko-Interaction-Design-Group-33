#!/bin/bash
# ─────────────────────────────────────────────────────────────
# Atomic Design Plugin — встановлення
# ─────────────────────────────────────────────────────────────

set -e

PLUGIN_DIR="$(cd "$(dirname "$0")" && pwd)"
GLOBAL_CLAUDE="$HOME/.claude"
PROJECT_CLAUDE=".claude"

echo ""
echo "╔══════════════════════════════════════════╗"
echo "║   Atomic Design + Vibe Coding Plugin     ║"
echo "╚══════════════════════════════════════════╝"
echo ""

# Запитай тип встановлення
echo "Куди встановити?"
echo "  1) Глобально (~/.claude) — доступно у всіх проєктах"
echo "  2) Локально (.claude) — тільки для поточного проєкту"
echo ""
read -p "Вибір [1/2]: " choice

if [ "$choice" = "1" ]; then
  TARGET="$GLOBAL_CLAUDE"
  echo "→ Глобальне встановлення: $TARGET"
else
  TARGET="$PROJECT_CLAUDE"
  echo "→ Локальне встановлення: $TARGET"
fi

# Створи папки
mkdir -p "$TARGET/skills"

# Копіюй skills
echo ""
echo "Копіюю skills..."
for skill in atomic-init atomic-audit atomic-refactor atomic-token atomic-component; do
  cp -r "$PLUGIN_DIR/.claude/skills/$skill" "$TARGET/skills/"
  echo "  ✓ /$skill"
done

# Копіюй або merge CLAUDE.md
if [ -f "$TARGET/../CLAUDE.md" ] && [ "$choice" = "2" ]; then
  echo ""
  echo "⚠️  Знайдено існуючий CLAUDE.md"
  read -p "Додати правила Atomic Design до нього? [y/n]: " merge
  if [ "$merge" = "y" ]; then
    echo "" >> "$TARGET/../CLAUDE.md"
    echo "---" >> "$TARGET/../CLAUDE.md"
    cat "$PLUGIN_DIR/CLAUDE.md" >> "$TARGET/../CLAUDE.md"
    echo "  ✓ CLAUDE.md оновлено"
  fi
else
  if [ "$choice" = "1" ]; then
    if [ -f "$TARGET/../.claude/CLAUDE.md" ]; then
      echo "  → CLAUDE.md вже існує, пропускаю"
    else
      cp "$PLUGIN_DIR/CLAUDE.md" "$GLOBAL_CLAUDE/CLAUDE.md"
      echo "  ✓ ~/.claude/CLAUDE.md створено"
    fi
  else
    cp "$PLUGIN_DIR/CLAUDE.md" "CLAUDE.md"
    echo "  ✓ CLAUDE.md створено"
  fi
fi

echo ""
echo "╔══════════════════════════════════════════╗"
echo "║              Готово! ✅                  ║"
echo "╚══════════════════════════════════════════╝"
echo ""
echo "Доступні команди в Claude Code:"
echo ""
echo "  /atomic-init     — новий проєкт з нуля"
echo "  /atomic-audit    — витягти систему з прототипу"
echo "  /atomic-refactor — рефакторинг існуючого сайту"
echo "  /atomic-token    — додати/змінити токен"
echo "  /atomic-component — побудувати/редагувати компонент"
echo ""
echo "Запусти claude і введи /atomic-init щоб почати."
echo ""
