# Book a table — validation

- [x] `npx tsc --noEmit` passes
- [x] screen shows 7 days, times 12:00–21:00 and the guests counter, buttons at least 48 px
- [x] for today there are no times earlier than now + 2 hours
- [x] "Check availability" is disabled until you pick a time
- [x] Friday, 19:00, 4 guests → "Table 5 is free" + both buttons (like the user flow)
- [x] Friday, 20:00, 4 guests → "No free table" + 17:00, 18:00, 19:00, 21:00;
      tapping 21:00 gives a free table
- [x] Friday, 20:00, 2 guests → a 2-seat table is free
- [x] changing date / time / guests hides the old answer
- [x] guests can't go below 1 or above 8
- [x] after "Check availability" it scrolls down to the answer
- [x] "Continue to pre-order" opens the Pre-order placeholder
