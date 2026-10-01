---
name: atomic-audit
description: "Audit existing code for components, hardcoded styles, and style drift; draft a design system."
---

# Atomic Audit — extract a system from existing code

Analyze the codebase and derive tokens and components.

## Input

Use the given directory, or the current directory if none is provided.

## 1. Scan files

Find and read CSS, SCSS, JSX, TSX, and HTML files. List files containing styles or components.

## 2. Extract hardcoded values

Find colors (hex, rgb(), rgba(), hsl()), spacing (padding, margin, gap), sizes (border-radius, font-size), and style drift between equivalent elements.

## 3. Inventory components

Find UI elements repeated at least twice. Classify each as an atom, molecule, or organism. Compare against baseline components such as Button, Input, and Card.

## 4. Draft system files

- design-system/TOKENS.md: propose CSS variables from observed values, with usage locations. Ask the user to confirm token semantics when needed.
- design-system/COMPONENTS.md: table of name, level, variants, hardcoded values to replace, usage, and dependencies.

## 5. Write docs/AUDIT-REPORT.md

Include style drift, the most common hardcoded values, missing baseline components, and a Storybook-first refactoring plan ordered as tokens, atoms, molecules, then pages.

## 6. Summarize

Report counts of colors and components. List generated files and suggest /atomic-refactor.
