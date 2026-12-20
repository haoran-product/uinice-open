---
name: uinice
description: UINice design systems for this project — React components on Tailwind v4 with the rules that keep a page on-system. Use whenever you build, restyle or review any page, component or UI in this project, pick a component, or write className/CSS, so the result follows the project's design system.
---

# UINice

This skill is the method. The look lives in `systems/<slug>/`, one folder per design system.
Read only what the task needs.

## 1 · Find the active system

1. Read the `UI system: <slug>` line in `AGENTS.md` at the project root, and list the folders in `systems/`.
2. Ask the user to confirm the system **as your first step, before you survey, plan, preview or change anything**, when any of these is true:
   - A prompt just told you to download and unzip a design system pack. Ask even when `AGENTS.md` already names that system or has no line yet.
   - `AGENTS.md` has no `UI system:` line.
   - The line names a system that is not in `systems/`.
   - A prompt or the user just asked for a different system than the line names (a new pack was installed, or "switch to Coral Fizz").
3. If none is true, use the system in the line. Do not ask.

How to ask: call your choice tool (`AskUserQuestion` in Claude Code) as a step of its own, and wait for the answer. Do not put the question inside a plan or a long message, and do not treat a later "I approve the plan" as the answer. Only if you have no choice tool, send a short message that is just the numbered list, and stop until the user answers.
- One option per folder in `systems/`. Label = the system's name, description = its genre, both from the first lines of `systems/<slug>/README.md`. Example: label `Graphite Atelier`, description `黑白工作台`.
- Put the default first and add "(current)" to its label: the system just asked for; otherwise the one in `AGENTS.md`; otherwise the only folder.
- Question: "Which design system should this project use?"

After the answer, write or replace the line in `AGENTS.md` (`- UI system: <slug>`), then go on. Switching later = the user says so, you ask the same way, you change the line.
If the user asks for a system that is not in `systems/`, say it is not installed in this MIT pack (browse all 100+ systems at https://uinice.com/pro).

Below, `SYS` means `systems/<slug>/`. Open `SYS/README.md` first: it gives the look in one line, the five rules you never break, and the component folder name `<dir>`.

## 2 · Pick your task

| Task | Read | Then |
|---|---|---|
| First time in this project: `SYS/styles/` is not imported in the global stylesheet yet | `SYS/STYLE.md` §1 Install | Install once, then continue below |
| Restyle existing pages | `SYS/STYLE.md` §2 and §3 | Change only the look, never features or copy |
| Build a new page or feature | **Always open `references/patterns.md` first**, even right after installing. Then the closest `SYS/templates/*/page.tsx` | Start from the closest pattern or template, not from a blank file. Name the pattern you started from when you report |
| "Which component should I use for X?" | `SYS/choose.md` | Then open that component's page |
| Use one component | `SYS/llms.txt` → `SYS/docs/<name>.md` | The page lists exports, variants and the template that uses it |

## 3 · Rules for every system

1. Use the system's components from `@/components/<dir>/`. Do not hand-roll a button, input, table or dialog that the system already has.
2. Use the tokens (`bg-card`, `text-muted-foreground`, `border-border`, `var(--chart-1…5)`). No hard-coded colours, gradients or emoji icons.
3. One primary action per screen.
4. Status colour always comes with a dot or icon **and** a word.
5. When the system's own rules (`SYS/README.md`, `SYS/STYLE.md` §3) say something more specific, they win.

## 4 · Where things are

```
SKILL.md                 ← this file: the method
references/
  patterns.md            ← 5 page patterns with code: sign-in, empty state, filtered table, settings form, confirm delete
systems/<slug>/          ← one design system
  README.md              ← look, five rules, component folder name
  STYLE.md               ← install, restyle workflow, all rules, component table
  choose.md              ← situation → component
  llms.txt               ← index: every file, one line each
  docs/*.md              ← one page per component
  styles/ components/ templates/
```

## 5 · Done means

Type-check passes, the browser console is clean, and you looked at the page at 1280px and 375px, light and dark if the project has dark mode. Check your diff against `SYS/README.md`'s five rules before you report.
