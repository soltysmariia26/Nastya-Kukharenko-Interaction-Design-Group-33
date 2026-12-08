---
name: atomic-audit
description: Audit an existing prototype or site. Find components, hardcoded styles, and style drift; draft TOKENS.md and COMPONENTS.md.
allowed-tools: Read, Write, Glob, Grep, Bash(find:*), Bash(cat:*)
argument-hint: "[path to codebase, or leave empty for current directory]"
---

# Atomic Audit — extract the system from existing code

Analyze the codebase and derive a design system.

## Input

$ARGUMENTS is a directory path. If empty, use the current directory.

## Step 1 — Scan files

Find CSS, SCSS, JSX, TSX, and HTML files. Read them and list files containing styles or components.

~~~bash
find "$ARGUMENTS" -type f \( -name "*.css" -o -name "*.scss" -o -name "*.jsx" -o -name "*.tsx" -o -name "*.html" \) | head -50
~~~

## Step 2 — Extract hardcoded values

Find:

- Colors: hex, rgb(), rgba(), and hsl() values.
- Spacing: pixel or rem values for padding, margin, and gap.
- Sizes: border-radius and font-size values.
- Style drift: conceptually identical elements with different values, such as buttons with 4px and 5px radii.

Group repeated values and note their file locations.

## Step 3 — Inventory components

Find UI elements repeated at least twice. Classify each as an atom, molecule, or organism. Compare against a baseline such as Button, Input, and Card.

## Step 4 — Draft system files

In design-system/TOKENS.md, propose tokens from the hardcoded values. For each token, list its CSS variable, observed values, and usage locations. Ask the user to confirm semantics when needed.

In design-system/COMPONENTS.md, create a table with: Name, Level, Existing variants, Hardcoded values to replace, Usage, and Dependencies.

## Step 5 — Write docs/AUDIT-REPORT.md

~~~markdown
# Audit Report

## Style drift
| Element | Values found | Suggested token |

## Top 10 hardcoded values to replace
| Value | Occurrences | Files |

## Missing baseline components
- [list]

## Storybook-first refactoring plan
1. Tokens, starting with colors.css and spacing.css
2. Atoms with the most occurrences
3. Molecules
4. Pages
~~~

## Step 6 — Summarize

Report counts for unique colors, spacing values, components by level, and style-drift cases. List generated files and suggest reviewing TOKENS.md before running /atomic-refactor.
