# Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Language | TypeScript (strict) | Types catch mistakes early, and the agent writes better code with them |
| Framework | React Native with **Expo** (SDK 58) | One codebase for Android and iPhone (Aziza's requirement), runs in Expo Go |
| Navigation | Expo Router, JS tabs (`expo-router/js-tabs`) + stacks | Comes with Expo. JS tabs look the same on Android, iPhone and web, and we can make the tab bar bigger |
| Data | Mock data in `src/data/` (menu, tables, slots that are already taken) | No server yet. Same shape a server would send later |
| Logic | `BookingService` in `src/services/` | One place to find tables and create bookings, like in the sequence diagram |
| Saving bookings | AsyncStorage (`@react-native-async-storage/async-storage`) | Simple, works on phone and web, bookings survive a restart |
| State | React Context | Screens need to share the booking in progress; no extra library needed |
| Styling | `StyleSheet` + `src/constants/theme.ts` | No UI library |
| Dish photos | Free photos from Wikimedia Commons in `assets/dishes/` (credits in `CREDITS.md`), emoji if there is no photo | The restaurant has no photos of its own yet |

## Design rules (for Aziza's parents)
- Text at least 18, titles 24–30
- Buttons at least 56 px high, anything you tap at least 48 px
- Colours (phase 6, then purple): plum `#4B2A7B`, turquoise `#1E8C93`, gold `#C99A2E` (ornament only),
  glaze white background `#F3F6F8`, ink text `#14213A`, pomegranate `#B3261E` for cancel
- Titles in Philosopher (`@expo-google-fonts/philosopher`), normal text in the system font
- Only light theme
- Prices like `65 000 UZS`

## Data model
From the class diagram (`docs/uml/`). One class per file in `src/models/`.

- `Customer` — name, phone. `makeBooking(table, date, time, guests)`
- `Booking` — date ("YYYY-MM-DD"), time ("HH:MM"), guests, status, confirmationNumber,
  tableNumber, customer, preOrder (or null). `confirm()`, `cancel()`, `addPreOrder()`
- `BookingStatus` — "requested" | "confirmed" | "cancelled"
- `Table` — number, seats. `isFree(date, time, bookings)`
- `PreOrder` — items, createdAt. `addItem()`, `total()`, `kitchenStartTime()`
- `OrderItem` — menuItem, quantity. `subtotal()`
- `MenuItem` — id, name, category, price (UZS), prepMinutes, photo, description. `formatPrice()`

Rules we agreed on:
- a booking takes the table for 2 hours
- the app gives the smallest free table that fits the group
- you have to book at least 2 hours before (Malika needs the time)
- kitchen starts at booking time minus the longest cooking time of the ordered dishes

## Running the app
- `npm install`, `npx expo start`, then scan the QR code with Expo Go,
  or press `w` to open the app in a web browser.
- `npx tsc --noEmit` has to pass.

## What we are not using
- No backend server or database in the first version
- No UI kit, no Redux or other state library
- No payments, no push notifications, no login
