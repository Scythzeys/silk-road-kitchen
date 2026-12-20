# Silk Road Kitchen — mobile app

Silk Road Kitchen is a busy family restaurant in Tashkent. On Friday and Saturday
evenings every table is taken, and guests wait 40 minutes for plov that takes an
hour to cook. The restaurant wants a mobile app.

## Input from stakeholders

- **Dilshod (owner)** wants fewer empty tables from people who book and never come,
  and wants guests to order their main dishes in advance so the kitchen can start on time.
- **Malika (head chef)** needs pre-orders at least 2 hours before the booking, and
  wants to see each dish and its quantity, not just a total price.
- **Aziza (manager)** wants a simple app that her parents could use: big buttons,
  few steps, clear prices in UZS. It must work on both Android and iPhone.
- **Guests** told us: "I want to see the menu with photos and prices, pick a time,
  and know for sure that my table is booked."

## How to run

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go (or press `w` to open it in the browser).
Type check: `npx tsc --noEmit`.

To try the main flow: Book a table → Friday, 19:00, 4 guests → Check availability →
Continue to pre-order → 1 plov and 2 achichuk → name and phone → Confirm booking.
Friday and Saturday at 20:00 are fully booked in the mock data, so you can also see
what happens when there is no free table.

The specs are in `specs/` (one folder per roadmap phase) and the design is in `docs/`.
