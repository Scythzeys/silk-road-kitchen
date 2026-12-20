# Home screen — plan

1. Clean the template
   1.1 `npm run reset-project`, delete the example
   1.2 remove the reset-project script from package.json
   1.3 app.json: name "Silk Road Kitchen", light theme
2. Theme
   2.1 `src/constants/theme.ts` (colours, font sizes, spacing, button height 56)
   2.2 `BigButton` component
3. Navigation
   3.1 root `_layout.tsx` with a Stack
   3.2 `(tabs)/_layout.tsx` with 3 tabs
   3.3 Home stack (`index` + `book`)
   3.4 placeholders for book, menu, bookings
4. Home screen
   4.1 picture
   4.2 name, picture, hours, address, two buttons
5. Check
   5.1 `npx tsc --noEmit`
   5.2 go through validation.md
