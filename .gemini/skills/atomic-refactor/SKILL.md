---
name: atomic-refactor
description: "Refactor existing code to Atomic Design. Always present a plan and get confirmation before editing; use Storybook before replacing code."
---

# Atomic Refactor — staged migration

Never edit immediately.

1. Analyze and present a file-and-line plan.
2. Edit only after explicit user confirmation.

## Storybook-first extraction

Before replacing existing code, create the component's four files in design-system/ using tokens and confirm it works in Storybook.

## Mode: tokens

Find hardcoded values and match them to TOKENS.md. Present a table of file, line, current value, token, and confidence. After confirmation, replace values and back up changed files.

## Mode: atom, molecule, or organism [name]

Find all usages in existing code and propose the component structure, props, and variants. After confirmation, create the component using atomic-component rules, replace existing usages, and update design-system/index.js and COMPONENTS.md.

## Mode: all

Migrate one stage at a time, with confirmation at each stage: tokens, most-used atoms, molecules, organisms.
