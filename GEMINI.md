# Atomic Design System — Project Rules

## Commands

- `/atomic-init` — Start a system from scratch
- `/atomic-audit` — Extract a system from an existing prototype/codebase
- `/atomic-refactor` — Migrate code in stages to the system
- `/atomic-token` — Add, inspect, or modify design tokens
- `/atomic-component` — Build, edit, or check components

## Core Principles

1. **Tokens Only — Zero Hardcoding:** Never hardcode colors, spacing, borders, or font sizes. Always use CSS variables defined in `design-system/TOKENS.md` and `tokens/`.
2. **Storybook-First Development:** When creating or editing components, update `[Name].stories.jsx` first to verify states in isolation (default, hover, active, disabled, loading) before implementing JSX or CSS.
3. **Bottom-Up Dependency Analysis:** When changing an organism or molecule, check whether the change belongs to a nested atom or token. Implement changes at the lowest suitable level and pass state via props.
4. **Import Contract for SVG & Icons:** Every icon or SVG is an atom living in its own file (e.g. `atoms/IconChevron/IconChevron.jsx`) and exported as a reusable constant/component. Inline SVGs in consumers or stories are forbidden duplicates.
5. **Grep for Duplicates Before Edits:** Before modifying an atom, search `design-system/` for inline copies (by SVG path, class name, or markup) to keep all consumers synchronized.

## Component Structure

Every component lives in its own directory `design-system/[level]/[Name]/` and contains exactly four files:
1. `[Name].jsx` — Component logic and props.
2. `[Name].css` — Token-only styles with CSS variables.
3. `[Name].stories.jsx` — Visual coverage for all variants, sizes, and states.
4. `README.md` — Props, states, dependencies, and usage contract.

## Missing Tokens

If a token is missing, do not invent one. Propose adding it via `/atomic-token add [category] [value] [name]` or ask for design clarification.
