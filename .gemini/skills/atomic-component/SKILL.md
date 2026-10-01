---
name: atomic-component
description: "Create, edit, or check components. Follow file encapsulation, Storybook-first edits, and bottom-up dependency analysis."
---

# Atomic Component — component workflow

Create or edit isolated components that use design tokens.

## Rules

1. Storybook-first: implement and review changes in [Name].stories.jsx first.
2. Bottom-up: when changing an organism, check whether the change belongs to a nested atom; edit the atom if it does.
3. Propagate atom state through props. Do not hardcode atom styles in organisms.
4. Treat SVGs and icons as atoms. Export a JS constant and import it. Inline SVG outside its atom is a duplication bug.
5. Each design-system/[level]/[Name]/ folder contains [Name].jsx, [Name].css, [Name].stories.jsx, and README.md. CSS uses tokens only.

## Map requests to tokens

- “Make it larger/smaller”: move one step on the matching scale in TOKENS.md.
- “Add space”: move up the --space-* scale.
- “Make it [color]”: use the matching semantic color.
- Ask whether changes are global (change a token) or local (add a component variant).

## Mode: create [level] [Name]

Read TOKENS.md and COMPONENTS.md; check for an existing component. Ask for variants, sizes, and states if unclear. Create the four files, register JS and CSS exports, and update COMPONENTS.md.

## Mode: edit [level] [Name]

Read all four files and child-atom READMEs as needed. Search design-system/ for inline copies of any changed atom and update hidden consumers in the same pass. Update stories first, then JSX/CSS, and update README.md.

## Mode: check [level] [Name]

Check for all four files, hardcoded CSS values, story coverage, accessibility attributes, and duplicate inline SVG in consumer files. Report findings.
