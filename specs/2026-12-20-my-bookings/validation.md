# My Bookings — validation

- [x] `npx tsc --noEmit` passes
- [x] with no bookings: "You have no bookings yet" + "Book a table"
- [x] after the user flow booking (Fri 19:00, 4 guests, 1 plov + 2 achichuk) the card
      shows the number, "Confirmed", Fri 25 Dec at 19:00, 4 guests · Table 5, dishes, total
- [x] reload the app (or close and open Expo Go) → the booking is still there
- [x] next booking already has name and phone filled in
- [x] "Cancel booking" → "Yes, cancel" → it says "Cancelled" and moves to "Past and cancelled";
      "Keep booking" does nothing
- [x] after cancelling, Friday 19:00 for 4 is free again (table 5)
