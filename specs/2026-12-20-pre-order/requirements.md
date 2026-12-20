# Pre-order — requirements

## Scope
- `PreOrder` and `OrderItem` classes like in the class diagram:
  - `OrderItem.subtotal()` = price × quantity
  - `PreOrder.addItem()`, `total()`, `kitchenStartTime(bookingTime)`
  - `Booking.preOrder` (0..1) and `Booking.addPreOrder()` — only the booking creates
    its pre-order (composition)
- `Kitchen.sendPreOrder(booking)` — fake, just keeps the order and logs it to the console
- `BookingService.createBooking(...)` in the same order as the sequence diagram:
  new booking (requested) → pre-order + items → send to kitchen → `confirm()` →
  booking number `SRK-` + 4 digits
- Pre-order screen:
  - line at the top: date · time · guests · table
  - all dishes by category with − / + (0–10)
  - total in UZS and "Kitchen starts cooking at HH:MM" (only if something is chosen)
  - "Your name" and "Phone" (+998 and 9 digits)
  - "Confirm booking", disabled until name and phone are ok
- `?mode=none` (book without pre-order): no dishes, title "Your details"
- Booking confirmed screen: check mark, "Your table is booked!", booking number,
  date/time, guests/table, dishes, total, "please arrive on time",
  "My bookings" and "Back to Home"

## Decisions
- kitchen start = booking time − longest cooking time of the chosen dishes
  (everything cooks at the same time)
- if the time is already taken or is now less than 2 hours away when you press
  Confirm, show a message + "Choose another time"
- double tap on Confirm can't make two bookings
- after confirming, Book a table is closed so you can't confirm the same table again
- bookings are only in memory for now, saving is phase 5
