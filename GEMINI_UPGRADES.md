# Atomic Design: Gemini Skill Improvements

These changes improve design-system quality and consistency in the Gemini skills.

## 1. Storybook-first development

**Problem:** Direct component edits hide the result in isolation.

**Rule:** Update .stories.jsx before changing .jsx or .css. Cover states such as hover, loading, and disabled.

## 2. Bottom-up dependency analysis

**Problem:** Organism-level edits can duplicate styles already owned by atoms.

**Rule:** For each requested change, check whether it belongs to a token, atom, or molecule before editing the organism. Implement it at the lowest suitable level and pass state through props.

## 3. Token visual review

**Problem:** A token change can unexpectedly affect many components.

**Rule:** Find the simplest atom using the token and review its Storybook states before completing the change. Stop if a visual regression is likely.

## 4. Component dependency graph

After each change, update the dependency table in COMPONENTS.md so future edits identify related components to review.

This document aligns the Gemini CLI and Claude skill standards.
