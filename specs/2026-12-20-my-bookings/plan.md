# My Bookings — plan

1. Storage: `src/services/storage.ts` — `bookingToData`, `bookingFromData`,
   `loadBookings`, `saveBookings`, `loadCustomer`, `saveCustomer`, `copyBooking`
2. State
   2.1 `BookingProvider`: load at start, save after each change,
       `addBooking`, `cancelBooking`, `customer`
   2.2 Pre-order uses `addBooking` and fills in name/phone
3. Screen
   3.1 `BookingCard` with status badge and two-step cancel
   3.2 `(tabs)/bookings.tsx`: title, two sections, empty state
4. Check: `npx tsc --noEmit` + validation.md (also reload the app)
