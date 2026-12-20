# Book a table — requirements

## Scope
- Classes `Customer`, `Table`, `Booking`, `BookingStatus` (`PreOrder` comes in phase 4)
- Fake data `src/data/tables.ts`: 8 tables (1–2: 2 seats, 3–5: 4 seats, 6–7: 6 seats,
  8: 8 seats) + other people's bookings on Friday and Saturday evenings, so we
  can see the "no free table" case
- `BookingService`:
  - `findFreeTable(date, time, guests)` → smallest free table that fits, or null
  - `suggestTimes(date, guests)` → other times that day with a free table
- `BookingProvider` (context) with the booking in progress and the list of bookings
- Book a table screen:
  - Date: next 7 days ("Today", "Tomorrow", then "Fri 25 Dec")
  - Time: 12:00–21:00 every hour. Times less than 2 hours from now are hidden (Malika)
  - Guests: − / + from 1 to 8
  - "Check availability" (disabled until a time is picked)
  - free → green box "Table 5 is free" + "Continue to pre-order" / "Book without pre-order"
  - not free → red box "No free table" + up to 4 closest free times. Tapping one
    checks it right away. If the whole day is full → "choose another date"

## Decisions
- a booking holds the table for 2 hours
- cancelled bookings don't hold a table
- if you change date, time or guests the old answer disappears
- after the answer the screen scrolls down to it (older people might not see it)
- both buttons go to `/pre-order` (placeholder for now), `?mode=none` = no pre-order
- more than 8 people → "please call the restaurant"
