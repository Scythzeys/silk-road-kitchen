# My Bookings — requirements

## Scope
- Save bookings (with pre-orders) with AsyncStorage and load them when the app starts
- Remember name and phone and fill them in next time
- My bookings screen:
  - "Upcoming" — confirmed bookings that haven't happened yet, soonest first
  - "Past and cancelled" — everything else, greyed out, newest first
  - each card: number, status (Confirmed / Cancelled / Visited), date and time,
    guests and table, dishes and total
  - upcoming cards have "Cancel booking" → asks again: "Yes, cancel" / "Keep booking"
    (no Alert pop-up because it doesn't work the same on web)
  - no bookings → "You have no bookings yet" + "Book a table"
- a cancelled booking frees the table (`Table.isFree` already skips cancelled ones)

## Decisions
- keys: `srk.bookings.v1` and `srk.customer.v1`. Saved as plain JSON (menu item ids,
  not whole items) and turned back into classes when loading
- we don't change React state in place: to cancel we copy the booking, cancel the
  copy and put it in the list
- while loading → "Loading…"
- if the saved data is broken, start with an empty list instead of crashing
