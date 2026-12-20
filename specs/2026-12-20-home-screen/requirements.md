# Home screen — requirements

## Scope
- Delete the example code from the Expo template
- Theme file with our colours and sizes
- Tab bar: Home, Menu, My bookings
- Home screen like `docs/wireframes/` (home)
- Menu and My bookings tabs are just "coming soon" placeholders for now

## Decisions
- JS tabs (`expo-router/js-tabs`) instead of native tabs, so the bar looks the same
  everywhere and we can make it 76 px high with bigger labels
- Tab icons are emoji (🏠 🍽️ 📋) — no icon library
- Folders: `(tabs)/(home)/` for Home (Book a table goes in the same stack later),
  `(tabs)/menu/`, `(tabs)/bookings.tsx`
- No real photo yet, so the home picture is a drawing (`assets/images/hero.png`)
- Light theme only, app name "Silk Road Kitchen"

## Context
- Aziza: big buttons, few steps (README)
- Design rules are in `specs/tech-stack.md`
