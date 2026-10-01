#!/bin/bash
# ─────────────────────────────────────────────────────────────
# Atomic Design Plugin — installer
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

# Choose install type
echo "Where should the plugin be installed?"
echo "  1) Globally (~/.claude) — available in all projects"
echo "  2) Locally (.claude) — current project only"
echo ""
read -p "Choose [1/2]: " choice

if [ "$choice" = "1" ]; then
  TARGET="$GLOBAL_CLAUDE"
  echo "→ Global install: $TARGET"
else
  TARGET="$PROJECT_CLAUDE"
  echo "→ Local install: $TARGET"
fi

# Create directories
mkdir -p "$TARGET/skills"

# Copy skills
echo ""
echo "Copying skills..."
for skill in atomic-init atomic-audit atomic-refactor atomic-token atomic-component; do
  cp -r "$PLUGIN_DIR/.claude/skills/$skill" "$TARGET/skills/"
  echo "  ✓ /$skill"
done

# Copy or merge CLAUDE.md
if [ -f "$TARGET/../CLAUDE.md" ] && [ "$choice" = "2" ]; then
  echo ""
  echo "⚠️  Existing CLAUDE.md found"
  read -p "Append the Atomic Design rules? [y/n]: " merge
  if [ "$merge" = "y" ]; then
    echo "" >> "$TARGET/../CLAUDE.md"
    echo "---" >> "$TARGET/../CLAUDE.md"
    cat "$PLUGIN_DIR/CLAUDE.md" >> "$TARGET/../CLAUDE.md"
    echo "  ✓ CLAUDE.md updated"
  fi
else
  if [ "$choice" = "1" ]; then
    if [ -f "$TARGET/../.claude/CLAUDE.md" ]; then
      echo "  → CLAUDE.md already exists; skipping"
    else
      cp "$PLUGIN_DIR/CLAUDE.md" "$GLOBAL_CLAUDE/CLAUDE.md"
      echo "  ✓ ~/.claude/CLAUDE.md created"
    fi
  else
    cp "$PLUGIN_DIR/CLAUDE.md" "CLAUDE.md"
    echo "  ✓ CLAUDE.md created"
  fi
fi

echo ""
echo "╔══════════════════════════════════════════╗"
echo "║               Done! ✅                    ║"
echo "╚══════════════════════════════════════════╝"
echo ""
echo "Available Claude Code commands:"
echo ""
echo "  /atomic-init     — new project from scratch"
echo "  /atomic-audit    — extract a system from a prototype"
echo "  /atomic-refactor — refactor an existing site"
echo "  /atomic-token    — add/change a token"
echo "  /atomic-component — build/edit a component"
echo ""
echo "Run claude and enter /atomic-init to begin."
echo ""
