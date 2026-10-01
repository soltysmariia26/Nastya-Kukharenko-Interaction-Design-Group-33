---
name: atomic-component
description: Create, edit, or check an atom, molecule, or organism. Read TOKENS.md and COMPONENTS.md first; list dependent components after edits.
allowed-tools: Read, Write, Bash(mkdir:*), Bash(cat:*), Bash(grep:*)
argument-hint: "[create|edit|check] [atom|molecule|organism] [Name]"
---

# Atomic Component — component workflow

Work only in design-system/atoms/, design-system/molecules/, or design-system/organisms/.

## Rules

1. Storybook-first: for edits, update stories before JSX or CSS.
2. Bottom-up: check token, atom, and molecule ownership before changing an organism. Edit the lowest suitable level.
3. Propagate atom state through props. Do not hardcode atom styles inside organisms.
4. For interactive components such as dropdowns, toggles, and modals, plan stories play(), a main.js handler, and markup in the consuming organism.
5. Treat SVGs and icons as atoms. Export them as JS constants and import them. Inline SVG outside its atom is a duplication bug.

## Do not

- Hardcode values; use tokens from TOKENS.md.
- Edit templates/, pages/, or tokens/.
- Create a component already listed in COMPONENTS.md.
- Duplicate existing atom markup; import the atom instead.

## Map natural-language requests to tokens

- “Make it larger/smaller”: move one step on the relevant scale, such as --text-md to --text-lg.
- “Add space/tighten it”: move up or down the --space-* scale.
- “Make it [color]”: use the matching semantic color in TOKENS.md.
- “Round it/sharpen it”: move on the --radius-* scale.

Always ask whether the change is global (change a token) or local (add a component variant).

## Input

$ARGUMENTS examples:

- create atom Button
- create molecule FormField
- edit atom Button
- check atom Button

If empty, ask what to do.

## Before work

Read design-system/TOKENS.md and design-system/COMPONENTS.md. If the component exists, read its README. For a molecule, also read the README files of its child atoms.

## Mode: create [level] [Name]

Check COMPONENTS.md first. If the component exists, ask before creating another. Ask for variants, sizes, states, and a reference if unclear.

Create a folder with four files:

1. [Name].jsx — component logic and props; use PropTypes or a TypeScript interface.
2. [Name].css — CSS variables only; no raw dimensions or colors.
3. [Name].stories.jsx — cover every variant, size, and state.
4. README.md — props, behavior, limits, examples, and dependencies.

Then update COMPONENTS.md, design-system/index.js, and design-system/index.css.

## Mode: edit [level] [Name]

1. Read all four component files.
2. For molecules and organisms, read child-atom READMEs.
3. Before editing, search design-system/ for inline copies of the changing atom. Search by a distinctive SVG path, class, or markup fragment:

~~~bash
grep -r "[distinctive string]" design-system/ --include="*.js" --include="*.jsx" --include="*.html"
~~~

Any match outside an import is a hidden dependency; update it in the same pass. COMPONENTS.md describes intended architecture; grep reveals actual usage. Check both.

4. Clarify the requested change. Use any provided reference.
5. Update [Name].stories.jsx first, then JSX and CSS.
6. List dependent molecules and organisms from COMPONENTS.md.
7. Change only the requested behavior and update README.md if props or behavior changed.

## Mode: check [level] [Name]

Check without editing:

1. Are all four files present?
2. Does CSS contain hardcoded values?
3. Do stories cover every variant and state?
4. Are accessibility attributes present?
5. Are COMPONENTS.md and index.js current?
6. Do consumer files contain duplicate inline SVG or markup?

Report concise findings with file and line locations.

## After work

Report the component, created or changed files, Storybook path, and dependent components to review.
