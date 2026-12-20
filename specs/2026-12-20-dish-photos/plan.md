# Dish photos — plan

1. Photos
   1.1 find free photos on Wikimedia Commons, note author + licence
   1.2 crop to square, 600×600 JPG, save as `assets/dishes/<menu id>.jpg`
   1.3 `assets/dishes/CREDITS.md`
2. Code
   2.1 `src/data/dish-photos.ts` (id → image + credit)
   2.2 `DishPhoto`: photo if there is one, otherwise emoji tile
   2.3 credit line under the photo on Dish details
3. Check: `npx tsc --noEmit` + validation.md
