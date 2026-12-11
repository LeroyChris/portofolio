# DESIGN.md

Source: getdesign.md catalog — **Spotify** (`free`). Applied to this portfolio.

"Content-first darkness": the UI recedes into near-black so content glows. One
brand accent (Spotify Green) used only for CTAs, links and active states. Pill
and circle geometry throughout. Bold/regular type binary. The site ships a
light mode too, built from the same tokens (the design is dark-first).

## Colors (dark / light)
- accent `#1ed760` / `#1db954` · accent-strong `#1db954` / `#169c46`
- accent-text `#1ed760` / `#0f7b33` (darker green in light mode so green text meets AA contrast)
- on-accent `#000000`
- canvas `#121212` / `#ffffff`
- surface `#181818` / `#f4f4f4`
- card `#1f1f1f` / `#ffffff`
- ink `#ffffff` / `#121212` · body `#e6e6e6` / `#2b2b2b` · mute `#b3b3b3` / `#6b6b6b`
- hairline `#2a2a2a` / `#e4e4e4` · outline `#7c7c7c` / `#8c8c8c`
- danger `#f3727f` / `#c0392b`

## Type
- Proprietary `SpotifyMixUI` / `CircularSp` replaced with `Inter` (400/600/700/800).
- Compact scale: section titles 24–30px bold, body 16px, captions 12px bold.
- Uppercase + wide tracking on section captions and button labels.

## Shape & rules
- Pill buttons (`rounded-full`) for all actions; circular avatars (`rounded-full`).
- Cards `rounded-lg` with 1px hairline border, no heavy shadow; inputs `rounded-md`.
- One accent only: green for CTAs, links, marks. Everything else achromatic.
- Header: solid canvas with hairline rule; logo is a lowercase monogram + green dot.

## Theme & language
- Light/dark toggled by a `.dark` class on `<html>`; semantic CSS vars in
  `src/index.css` (`@theme inline`) flip the palette. Default: dark.
- EN/ID toggled in-app; UI chrome in `src/i18n.js`, content is bilingual
  (`{ en, id }`) in `src/content/`.

Tokens live in `src/index.css` under `@theme inline`.
