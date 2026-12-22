---
paths: ["apps/web/**"]
---

# Web screens

A screen is built from parts. `src/components/ui` has the basic parts from
shadcn. `src/components/kit` has our own parts. The first line of each part
says what it is for.

## Choose a part

Stop at the first step that gives you what the screen needs:

1. Use a part as it is.
2. Add a `cva` variant to a part. Do not copy the part.
3. Build it from parts, in the screen. If two screens need it, put it in
   `kit`.
4. Add a part from the shadcn registry with the `web-add-primitive` skill.
5. Write a new part in `kit`, built from the parts in `ui`.

## Rules

- A screen writes no `<button>`, `<input>`, `<select>`, `<textarea>`,
  `<table>` or `<dialog>`.
- Colors and the radius come from `src/styles/tokens.css` through Tailwind
  names, such as `bg-background`. Write no inline `style`.
- Do not use the Tailwind palette, such as `bg-red-500`. No tool checks
  this.
- To add a color, add a token with a light and a dark value, and its name in
  `@theme inline`.
- `oxlint` rejects a class that the theme does not have, an arbitrary value
  such as `p-[7px]`, a raw element and an inline `style`.
- Pick a look with a variant, not with a class that overrides the part.
- Read data only through the generated hooks in `src/generated/api.ts`.
- Show a failure as a reason and one action that the user can take.
