---
name: atomic-token
description: Add or change design tokens and breakpoints. Assess impact before edits.
allowed-tools: Read, Write, Grep, Bash(find:*), Bash(cat:*)
argument-hint: "[add|change|breakpoint|show] [token-name] [value]"
---

# Atomic Token — token management

Work only in design-system/tokens/ and design-system/TOKENS.md.

## Do not

- Edit components, pages, or application logic.
- Add tokens without explicit direction.
- Change values without impact analysis.

## Map natural-language requests to tokens

- “Make it darker/lighter”: move on the color scale, such as blue-500 to blue-600 or blue-400.
- “Increase spacing”: move up one step on --space-*.
- “Round it more”: move up one step on --radius-*.

## Input

Examples: add radius 20px; add color #6366F1 accent; change primary #4F46E5; breakpoint wide 1920px; show.

## Mode: show

Read TOKENS.md and list tokens by category.

## Mode: add [category] [value] [name]

1. Check for similar tokens. If one exists, show its value and offer to reuse it, add a new token, or change the existing token with its impact.
2. Ask where the new token will be used.
3. After confirmation, add it to the appropriate tokens/[category].css scale and TOKENS.md with a short semantic comment.
4. Report what was added and where to use it.

## Mode: change [token-name] [new-value]

1. Find every use:

~~~bash
grep -rn "[token-name]" design-system/ src/ --include="*.css" --include="*.jsx" --include="*.tsx"
~~~

2. Report the old and new values, use locations, and number of affected components. Classify the change as local (1–3 components) or broad.
3. Ask for confirmation.
4. Find the simplest atom using the token and review its code and Storybook states: default, hover, disabled, and loading. Report likely visual regression; stop and ask if one is likely.
5. After confirmation, change only the token value in the CSS file and TOKENS.md. Components inherit the CSS variable.

## Mode: breakpoint [name] [size]

Treat this as a broad change. Find existing @media and max-width rules, then ask what changes at the new breakpoint: container width, grid margins and gutters, font sizes, or components. After confirmation, update the relevant token CSS file and TOKENS.md. Change component styles or fonts only when requested.

## After a change

Report the changed token files, affected components, and the simplest Storybook example to review.
