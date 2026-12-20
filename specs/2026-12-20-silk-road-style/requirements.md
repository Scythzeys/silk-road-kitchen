# Silk Road style — requirements

## Scope
The app works, but it looks like every other app: cream background and a
terracotta button. We want it to look like *our* restaurant.

Idea: Rishtan ceramics and the blue tiles of the Registan.
- Colours:
  - lapis blue `#1B3A6B` — headers, tab bar, main buttons
  - turquoise `#1E8C93` — "table is free", success
  - gold `#C99A2E` — the ornament and small highlights only
  - glaze white `#F3F6F8` — background, white cards on top
  - ink `#14213A` — text
  - pomegranate `#B3261E` — cancel / errors
- Titles in **Philosopher** (Google font, has an Eastern feel), normal text stays
  in the system font so it is easy to read
- One special thing: an ornament stripe with 8-pointed stars (like on the tiles)
  under every header and on top of the tab bar
- Home: blue top part with the name, the picture and the ornament, buttons below
- The picture on Home in the same blue colours

## Decisions
- The ornament is a small picture (`assets/images/ornament.png`) repeated
  across the screen, so no SVG library is needed
- Headers and stack options are in one place (`stackScreenOptions` in the theme)
  instead of copied in 3 layouts
- The app waits until the font is loaded before showing anything
- Big buttons, big text and contrast stay the same as before (Aziza)
- Gold is never used for text on white (too low contrast)
