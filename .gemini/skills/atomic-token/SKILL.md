---
name: atomic-token
description: "Manage design tokens and assess their visual impact. Review the simplest affected atom in Storybook after changes."
---

# Atomic Token — token management

Work only in design-system/tokens/ and design-system/TOKENS.md.

## Visual review

After changing a token, find the simplest atom that uses it, review its code and Storybook states, and tell the user how many components are affected. Ask them to review that Storybook example.

## Map requests to tokens

- “Make it darker/lighter”: move on the color scale in TOKENS.md.
- “Increase spacing”: move on the --space-* scale.
- “Round it”: move on the --radius-* scale.

## Modes

- show: list tokens by category with semantic comments.
- add [category] [value] [name]: check for similar tokens, ask where the new token will be used, then update the relevant token CSS file and TOKENS.md.
- change [name] [new value]: find every use, report the number of affected components, ask for confirmation, then update CSS and Markdown.
- breakpoint [name] [size]: find @media rules, ask what changes at this breakpoint, then update the relevant token file and TOKENS.md.

## Do not

- Edit components directly; they inherit CSS variable changes.
- Change values without impact analysis.
