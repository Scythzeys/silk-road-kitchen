# Roadmap

Phases are small: each one is a slice of the app that can be built, checked
and merged on its own.

## Phase 1 — Home screen ✅
- [x] Remove the example code of the Expo template (`npm run reset-project`)
- [x] Theme: colours, font sizes, button height
- [x] Tab bar with Home, Menu and My Bookings
- [x] Home screen as in `docs/wireframes/`: restaurant name, photo, opening
      hours, "Book a table" and "View menu" buttons

## Phase 2 — Menu ✅
- [x] Mock data for menu items, following the `MenuItem` class
- [x] Menu screen grouped by category, with photo, name and price in UZS
- [x] Dish details screen

## Phase 3 — Book a table ✅
- [x] `Customer`, `Table`, `Booking` classes
- [x] Fake tables and some already booked slots for Friday/Saturday evening
- [x] `BookingService`: find a free table, suggest other times
- [x] Book a table screen: date, time, guests, "Check availability"
- [x] Show "table is free" or "no free table" + other times

## Phase 4 — Pre-order ✅
- [x] `PreOrder` and `OrderItem` classes
- [x] Pre-order screen with − / + for each dish, total, kitchen start time
- [x] Name + phone, "Confirm booking", send the order to the (fake) kitchen
- [x] Booking confirmed screen with the booking number

## Phase 5 — My Bookings ✅
- [x] Save bookings with AsyncStorage
- [x] My bookings screen with all bookings and their status
- [x] Cancel a booking
- [x] Remember name and phone for next time

## Phase 6 — Silk Road style ✅
- [x] Our own look: Registan blue, turquoise and gold, Philosopher font for titles
- [x] Ornament stripe under the headers and on the tab bar
- [x] New Home top part and picture

## Phase 7 — Dish photos ✅
- [x] Free photos of the dishes from Wikimedia Commons, with credits
- [x] Show them on Menu, Dish details and Pre-order

Later (not planned yet): online payment, reviews, loyalty points, Uzbek and Russian,
a real server and a screen for the kitchen.
