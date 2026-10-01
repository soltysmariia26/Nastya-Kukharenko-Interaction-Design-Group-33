---
name: atomic-init
description: "Initialize an Atomic Design system with tokens, components, user flows, and Storybook support."
---

# Atomic Init — start from scratch

Prepare a foundation for a new project without hardcoded styles.

## Input

Use the product description or documentation path provided. If neither is given, ask what the product does, who uses it, and what their main actions are.

## 1. Create docs/USER-FLOWS.md

Describe each flow's start, steps, outcome, and transition triggers. List each screen's goal, user actions, data, and states: loading, empty, filled, error, success.

## 2. Create design-system/COMPONENTS.md

Inventory UI elements from the flows and group them into atoms, molecules, and organisms. Include variants, states, usage, and dependencies. Compare against baseline elements such as Button, Input, Textarea, Select, Checkbox, Radio, Toggle, Label, Link, IconButton, Tab, Badge, Avatar, Icon, Divider, Spinner, Tooltip, and EmptyState.

## 3. Create design-system/TOKENS.md

Ask whether a mood board or reference is available. Analyze it if provided; otherwise propose starter values. Add short semantic comments so requests such as “make it blue” map to the right token.

Include color, spacing, typography, shape, grid, and motion tokens as needed.

## 4. Create the structure

Create design-system/tokens, atoms, molecules, organisms, templates, pages, and docs. Add tokens/index.css, index.js, and index.css for token imports and component exports.

## 5. Set up Storybook

Check whether Storybook is configured. If not, suggest or create a basic integration structure.

## 6. Summarize

List generated files and directories, then suggest /atomic-component create atom Button.
