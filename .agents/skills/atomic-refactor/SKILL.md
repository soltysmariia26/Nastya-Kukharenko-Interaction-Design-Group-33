---
name: atomic-refactor
description: Migrate an existing site or prototype to Atomic Design. Replace hardcoded values with tokens and extract components in stages. Always plan first and execute after confirmation.
allowed-tools: Read, Write, Glob, Grep, Bash(find:*), Bash(cat:*), Bash(cp:*)
argument-hint: "[atom|molecule|organism|tokens|all] [component name or all]"
---

# Atomic Refactor — staged migration

Refactor existing code to use the Atomic Design system.

## Required two-step process

1. Analyze and present a plan without editing.
2. Execute only after the designer confirms.

Never edit before presenting the plan.

## Storybook-first extraction

When extracting a component:

1. Create its four files in design-system/: JSX, CSS, stories, and README, using tokens.
2. Confirm it works visually in Storybook.
3. Only then replace the existing code with an import of the new component.

## Input

$ARGUMENTS can be:

- tokens — replace hardcoded values with tokens
- atom Button — extract an atom
- molecule FormField — extract a molecule
- organism Header — extract an organism
- all — migrate in stages

If empty, ask what to refactor.

## Prerequisites

Confirm design-system/TOKENS.md and design-system/COMPONENTS.md exist. If either is missing, stop and suggest /atomic-audit.

## Mode: tokens

1. Find hardcoded values in the requested files and match each to TOKENS.md.
2. Present a table: File, Line, Current value, Token, Confidence.
3. Mark confidence as 100% for exact matches, 80% for close matches, or ? when a decision is needed.
4. Ask for confirmation, including token choices for uncertain matches.
5. Replace values file by file, summarize each file, and back it up to .backup/[filename].[timestamp].

## Mode: atom, molecule, or organism

1. Find all occurrences and show the current implementation and differences.
2. Present an extraction plan listing the component path, props, affected files, line numbers, and index files to update.
3. Wait for confirmation or corrections.
4. Back up original files.
5. Create all four component files and review them in Storybook.
6. Replace existing occurrences only after Storybook review.
7. Update design-system/index.js, design-system/index.css, and COMPONENTS.md with dependencies.

## Mode: all

Migrate in this order: tokens, atoms with the most occurrences, molecules, organisms. Present a plan and wait for confirmation at each stage.

## After each change

Report changed files and lines, backup location, the Storybook path to review, dependent components, and the next proposed step.
