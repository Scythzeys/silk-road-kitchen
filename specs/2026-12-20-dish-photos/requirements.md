# Dish photos — requirements

## Scope
- Real photos instead of emoji for the dishes, on the Menu, Dish details and Pre-order screens
- The restaurant still has no photos of its own, so we use free photos from
  Wikimedia Commons (CC0 / CC BY / CC BY-SA)
- Every photo shows its author and licence on the Dish details screen, and all of them
  are listed in `assets/dishes/CREDITS.md` (the licences ask for this)

## Decisions
- Photos are cropped to a square and made 600×600 JPG, so the app stays small
  (all 17 together about 1 MB)
- `src/data/dish-photos.ts` maps a menu item id to its picture and credit
- If a dish has no photo (Tashkent salad — nothing free on Commons), the old emoji tile
  is shown, so nothing breaks
- When the restaurant sends its own photos, we only replace the files in `assets/dishes/`
