# Menu — plan

1. Model and data
   1.1 `formatUZS()` in `src/utils/format.ts`
   1.2 `MenuItem` class + `Category` type
   1.3 `src/data/menu.ts`: `MENU`, `CATEGORIES`, `findMenuItem`, `menuByCategory`
2. Components
   2.1 `DishPhoto` (emoji on a coloured tile)
3. Screens
   3.1 `(tabs)/menu/index.tsx` — category buttons + list
   3.2 `(tabs)/menu/[id].tsx` — dish details
   3.3 add `[id]` to the menu stack layout
4. Check
   4.1 `npx tsc --noEmit`
   4.2 validation.md
