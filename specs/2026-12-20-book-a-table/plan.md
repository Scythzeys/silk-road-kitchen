# Book a table — plan

1. Time helpers in `src/utils/time.ts`
   (`toMinutes`, `fromMinutes`, `nextDays`, `formatDay`, `availableTimes`, ...)
2. Models: `booking-status.ts`, `customer.ts`, `table.ts`, `booking.ts`
3. Data and service
   3.1 `src/data/tables.ts` — tables + other guests' bookings
   3.2 `src/services/booking-service.ts` — `findFreeTable`, `suggestTimes`
4. State
   4.1 `src/state/booking-context.tsx` — `BookingProvider`, `useBooking()`
   4.2 wrap the root layout in it
5. UI
   5.1 `ChoiceButton` and `Stepper` components
   5.2 `(tabs)/(home)/book.tsx`
   5.3 placeholder `src/app/pre-order.tsx`
6. Check: `npx tsc --noEmit` + validation.md
