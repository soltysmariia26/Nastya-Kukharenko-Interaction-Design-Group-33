# Atomic Design System — Project Rules

## Commands

- /atomic-init — start a system from scratch
- /atomic-audit — extract a system from a prototype
- /atomic-refactor — migrate a live site to the system
- /atomic-token — add or change tokens
- /atomic-component — build or edit a component

## Always follow

### Do not

- Hardcode colors, spacing, or fonts; use CSS variables from tokens/.
- Create a component already listed in COMPONENTS.md.
- Edit files outside the requested scope.
- Add tokens without explicit design direction.
- Invent values such as 13px padding or a 7px radius.

### If a token is missing

Do not invent one. Ask: “Which token should I use for [property]? Available: [--token-a: Xpx], [--token-b: Ypx].”

### Project structure

~~~text
design-system/
├── TOKENS.md
├── COMPONENTS.md
├── AGENT-RULES.md
├── tokens/
│   ├── colors.css
│   ├── spacing.css
│   ├── typography.css
│   ├── shape.css
│   ├── motion.css
│   └── index.css
├── atoms/
├── molecules/
├── organisms/
├── templates/
├── pages/
└── index.js
~~~

### Create four files per component

1. ComponentName.jsx
2. ComponentName.css — tokens only
3. ComponentName.stories.jsx
4. README.md — props, states, limits, and dependencies
