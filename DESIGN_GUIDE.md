# Design System Guide: Working with Gemini CLI

Use natural language; map requests to existing design tokens and components.

## 1. Natural-language requests

| Request | Action |
| --- | --- |
| “Make the heading larger” | Move from the current type token, such as --text-md, to the next size, such as --text-lg. |
| “Add space inside the card” | Move up the spacing scale, such as --space-2 to --space-4. |
| “Make it blue” | Use the semantic brand token, such as --color-primary. |
| “Make the corners rounder” | Move one step up the radius scale in TOKENS.md. |

## 2. Global or local changes

Ask whether the change should be global or local.

- Global: change a token. For example, changing --color-primary affects every component that uses it.
- Local: add a component variant. For example, change the color of one PromoCard.

## 3. Storybook-first development

Make the change in the component's .stories.jsx file first. Review it in Storybook, then apply it to the component.

## 4. Bottom-up analysis

Resolve changes at the lowest suitable level: token, atom, molecule, then organism. This keeps styles consistent and avoids hardcoding.

## 5. SVG and icon imports

Treat each SVG or icon as an atom. Keep it in its own file, export it as a JavaScript constant, and import it wherever needed.

Do not duplicate inline SVG in stories or organisms. Before changing an icon atom, search for copies so every use stays consistent.
