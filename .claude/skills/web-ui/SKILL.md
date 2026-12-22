---
name: web-ui
description: Build or change a screen of the web app from the existing parts. Use when a task adds a screen, changes a layout or needs a new part for a screen.
---

# Web screen

1. Read `.claude/rules/web.md`. Then read the first line of each file in
   `apps/web/src/components/ui` and `apps/web/src/components/kit`.
2. Name each block of the screen, such as header, list, form or notice.
   Match each block to a part.
3. If no part fits, follow the order in "Choose a part" of the rule.
4. Write the screen in `apps/web/src/scopes/<scope>` and export it from the
   `index.ts` of the scope.
5. Load data with the generated hooks. Handle the pending, error and empty
   states.
6. Write a test that finds elements by role and name, as a user does.
7. Run `mise run dev` and look at the screen in light and dark, and at phone
   width.
8. Run `mise run check` and fix every failure.
