# Atomic Design + Vibe Coding — Claude Code Plugin

Five commands for building and maintaining Atomic Design systems with Claude Code.

## Install

~~~bash
git clone <repository-url> atomic-design-plugin
cd atomic-design-plugin
chmod +x install.sh
./install.sh
~~~

Choose a global install (all projects) or a local install (current project).

## Commands

### /atomic-init [product description]

Use for a new project. Creates user flows, inventories components, drafts design tokens, and creates the system structure.

Example: /atomic-init B2B analytics dashboard for metrics and team management

### /atomic-audit [code path]

Use with an existing prototype or site. Scans code for hardcoded styles and drift, drafts TOKENS.md and COMPONENTS.md, and reports the ten highest-priority issues.

Example: /atomic-audit ./src

### /atomic-refactor [scope]

Use after an audit to migrate code in stages. Shows a plan before editing and backs up files before changes.

~~~text
/atomic-refactor tokens       Replace hardcoded values with tokens
/atomic-refactor atom Button  Extract a component
/atomic-refactor all          Refactor in stages
~~~

### /atomic-token [action] [token] [value]

Add or change a token. Assesses impact before broad changes.

~~~text
/atomic-token add radius 20px
/atomic-token change primary #4F46E5
/atomic-token breakpoint wide 1920px
/atomic-token show
~~~

### /atomic-component [action] [level] [name]

Create, edit, or check a component. Reads TOKENS.md and COMPONENTS.md first. Before editing, searches for inline copies of the component; afterward, lists dependent components to review.

~~~text
/atomic-component create atom Button
/atomic-component create molecule FormField
/atomic-component edit atom Button
/atomic-component check atom Button
~~~

## Typical workflows

New project:

~~~text
/atomic-init [description]
Review TOKENS.md
/atomic-component create atom Button
/atomic-component create atom Input
/atomic-component create molecule FormField
~~~

Existing prototype:

~~~text
/atomic-audit ./src
Review the report
/atomic-refactor tokens
Approve the plan
/atomic-refactor atom Button
~~~

Design change:

~~~text
/atomic-token change primary #new-color
~~~

## Installed files

Global skills go in ~/.claude/skills/. Local skills go in .claude/skills/.

~~~text
.claude/skills/
├── atomic-init/SKILL.md
├── atomic-audit/SKILL.md
├── atomic-refactor/SKILL.md
├── atomic-token/SKILL.md
└── atomic-component/SKILL.md
~~~

## Compatibility

Works with Claude Code CLI and IDE integrations such as Cursor, VS Code, Windsurf, and Zed.

Based on the Atomic Design framework.
