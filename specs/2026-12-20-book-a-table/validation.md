# Book a table — validation

- [ ] `npx tsc --noEmit` passes
- [ ] screen shows 7 days, times 12:00–21:00 and the guests counter, buttons at least 48 px
- [ ] for today there are no times earlier than now + 2 hours
- [ ] "Check availability" is disabled until you pick a time
- [ ] Friday, 19:00, 4 guests → "Table 5 is free" + both buttons (like the user flow)
- [ ] Friday, 20:00, 4 guests → "No free table" + 17:00, 18:00, 19:00, 21:00;
      tapping 21:00 gives a free table
- [ ] Friday, 20:00, 2 guests → a 2-seat table is free
- [ ] changing date / time / guests hides the old answer
- [ ] guests can't go below 1 or above 8
- [ ] after "Check availability" it scrolls down to the answer
- [ ] "Continue to pre-order" opens the Pre-order placeholder
