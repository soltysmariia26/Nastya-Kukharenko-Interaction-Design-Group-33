---
name: atomic-init
description: Initialize an Atomic Design system from a product idea or description when no prototype or design exists.
allowed-tools: Read, Write, Bash(mkdir:*), Bash(ls:*), Bash(cat:*)
argument-hint: "[product description or path to docs]"
---

# Atomic Init — start from scratch

Build the foundation for a new Atomic Design project.

## Input

$ARGUMENTS contains a product description or documentation path. If empty, ask: “What is the product, who uses it, and what are its main user actions?”

## Step 1 — Analyze and create USER-FLOWS.md

Read the input and create docs/USER-FLOWS.md:

~~~markdown
# User Flows

## [Flow name]
- Start: [entry point]
- Steps: [1→2→3]
- End: [outcome]
- Transition triggers: [what starts the next step]

## Screens
### [Screen name]
- Goal: [purpose]
- User actions: [available actions]
- Data: [displayed or entered]
- States: loading / empty / filled / error / success
~~~

## Step 2 — Create COMPONENTS.md

List UI elements from USER-FLOWS.md and save them in design-system/COMPONENTS.md:

~~~markdown
# Components Registry

## Atoms
| Name | Variants | States | Used in | Dependencies |
|------|----------|--------|---------|--------------|
| Button | primary, secondary, ghost, danger | default, hover, disabled, loading | app-wide | None |

## Molecules
...

## Organisms
...
~~~

Check this baseline atom list and add any missing items the product needs: Button, Input, Textarea, Select, Checkbox, Radio, Toggle, Label, Link, IconButton, Tab, BreadcrumbItem, Badge, Avatar, Tag, Icon, Divider, Skeleton, Spinner, ProgressBar, Tooltip, EmptyState, Image.

## Step 3 — Create TOKENS.md

Ask whether the designer has a mood board or reference. If provided, analyze it; otherwise suggest starter values based on the product type.

Save design-system/TOKENS.md. Add short semantic comments to each token so future requests can map to it:

~~~markdown
# Design Tokens

## Colors
--color-primary: #[hex] /* Main brand color; use for “make it blue/branded” */
--color-secondary: #[hex] /* Supporting color for less prominent elements */
--color-success: #[hex] /* Success, confirmed, or active */
--color-warning: #[hex] /* Warnings */
--color-danger: #[hex] /* Delete, error, or destructive actions */
--color-neutral-50: #[hex] /* Lightest neutral; backgrounds and surfaces */
...
--color-neutral-900: #[hex] /* Darkest neutral; primary text */
--color-bg-page: #[hex] /* Page background */
--color-bg-card: #[hex] /* Card and panel background */
--color-text-primary: #[hex] /* Primary text */
--color-text-secondary: #[hex] /* Supporting text, labels, placeholders */

## Spacing
--space-1: 4px
--space-2: 8px
--space-3: 12px
--space-4: 16px
--space-6: 24px
--space-8: 32px
--space-12: 48px
--space-16: 64px

## Grid
--grid-cols-desktop: 12
--grid-gutter-desktop: 24px
--grid-margin-desktop: 40px
--grid-cols-tablet: 8
--grid-gutter-tablet: 20px
--grid-margin-tablet: 24px
--grid-cols-mobile: 4
--grid-gutter-mobile: 16px
--grid-margin-mobile: 16px
--container-max: 1280px

## Typography
--font-sans: [font name], sans-serif
--font-mono: [font name], monospace
--text-xs: 11px
--text-sm: 13px
--text-md: 15px
--text-lg: 17px
--text-xl: 20px
--text-2xl: 24px
--text-3xl: 30px
--weight-regular: 400
--weight-medium: 500
--weight-semibold: 600
--leading-tight: 1.25
--leading-base: 1.5
--leading-relaxed: 1.7

## Shape
--radius-sm: 4px
--radius-md: 8px
--radius-lg: 12px
--radius-xl: 16px
--radius-full: 9999px
--border-thin: 0.5px
--border-base: 1px
--border-medium: 2px
--shadow-sm: 0 1px 3px rgba(0,0,0,.08)
--shadow-md: 0 4px 12px rgba(0,0,0,.10)
--shadow-lg: 0 8px 24px rgba(0,0,0,.12)

## Motion
--duration-instant: 80ms
--duration-fast: 150ms
--duration-base: 200ms
--duration-slow: 300ms
--ease-default: cubic-bezier(.4,0,.2,1)
--ease-out: cubic-bezier(0,0,.2,1)
--ease-in: cubic-bezier(.4,0,1,1)
--ease-spring: cubic-bezier(.34,1.56,.64,1)
~~~

## Step 4 — Create the file structure

~~~bash
mkdir -p design-system/{tokens,atoms,molecules,organisms,templates,pages} docs
~~~

Create design-system/tokens/index.css to import token files, an empty design-system/index.js for component exports, and an empty design-system/index.css for component styles.

## Step 5 — Summarize

Report files and component counts, then suggest:

~~~text
/atomic-component create atom Button
~~~
