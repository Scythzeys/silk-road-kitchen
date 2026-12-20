# Pre-order — plan

1. Models
   1.1 `OrderItem` with `subtotal()`
   1.2 `PreOrder` with `addItem`, `total`, `kitchenStartTime`, `dishCount`
   1.3 `Booking`: `preOrder` + `addPreOrder()`
2. Services
   2.1 `src/services/kitchen.ts`
   2.2 `BookingService.createBooking()` + `findTable()`, unique booking numbers
   2.3 `src/utils/phone.ts` (clean / check the phone number)
3. Screens
   3.1 `TextField` component
   3.2 `src/app/pre-order.tsx`
   3.3 `src/app/booking-confirmed.tsx` (no back button / swipe back)
   3.4 add it to the root stack
4. Check: `npx tsc --noEmit` + validation.md, following the user flow
   (4 guests, Friday 19:00, 1 plov + 2 achichuk)
