# Pre-order — validation

- [ ] `npx tsc --noEmit` passes
- [ ] Friday 19:00 for 4 → "Continue to pre-order" → top line says
      "Fri 25 Dec · 19:00 · 4 guests · Table 5"
- [ ] + on Tashkent plov once and on Achichuk twice → Total `115 000 UZS`
      and "Kitchen starts cooking at 18:00"
- [ ] "Confirm booking" is disabled with no name or a phone shorter than 9 digits
- [ ] after Confirm: booking number like `SRK-1234`, Fri 25 Dec at 19:00, 4 guests · Table 5,
      1 × Tashkent plov, 2 × Achichuk, total
- [ ] the console shows "Kitchen received pre-order SRK-…"
- [ ] booking Friday 19:00 for 4 again → "No free table" (our booking took table 5)
- [ ] "Book without pre-order" only asks for name and phone and makes a booking with no dishes
- [ ] "Back to Home" goes Home and Back doesn't return to Pre-order
