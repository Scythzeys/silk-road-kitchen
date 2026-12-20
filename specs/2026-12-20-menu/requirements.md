# Menu — requirements

## Scope
- `MenuItem` class like in the class diagram (id, name, category, price, prepMinutes,
  photo, description + `formatPrice()`)
- Fake menu in `src/data/menu.ts`: 18 dishes in 6 categories — Main dishes,
  Soups, Salads, Bakery, Drinks, Desserts. Plov takes 60 minutes
- Menu screen: category buttons on top, then the list grouped by category
  (photo, name, price, ›)
- Dish details: photo, name, price, cooking time, description, "Book a table".
  Tab bar stays visible

## Decisions
- "Photos" are emoji on a coloured square, one colour per category
- Price format `65 000 UZS` (`formatUZS` in `src/utils/format.ts`)
- Tapping a category scrolls the list to it
- Dish details is `(tabs)/menu/[id].tsx` so Back goes to the menu
- Wrong id → "Dish not found" + button back

## Not now
- Adding dishes to a pre-order from the menu (that's on the Pre-order screen in phase 4)
