# Liquid glass redesign

## Goal

Replace the bold-border bento look with clear liquid glass on yellow, across the whole app. The desktop grid and entrance animation stay. Mobile becomes full screen.

## Style

- **Background:** plain yellow, a soft gradient from `#ffe88f` to `#ffc21f`. No shapes behind it.
- **Glass on yellow:** light blur, a faint white gradient, a bright rim and a soft shadow. No solid borders, no hard offset shadows.
- **Glass over videos and photos:** yellow tint, about 90% opaque, so black text stays readable on dark and light media.
- **Buttons:** main actions are black pills with yellow text. Secondary actions are clear glass pills. The Contact tile stays black.
- **Type:** Bricolage Grotesque, unchanged.
- **Browsers:** CSS only: no SVG filters, no WebGL. Same look in Chrome, Edge, Firefox and Safari.

## Desktop and tablet (600px and up)

- Landing: same grid, same entrance, new surfaces.
- Projects list, project page, About and 404: same layouts, new surfaces. The project page keeps the native video controls.

## Mobile (below 600px)

**Home (feed, first screen).** The portrait fills the screen. The nav floats at the top with "Projets" and "À propos". A glass card at the bottom holds the title and description.

**Project feed.** The video spans the full width from the top. A blurred copy of its poster fills what is left below, so nothing is cropped.

- A glass pill at the bottom shows the title and one line of description. The round arrow opens the project.
- Tapping the text unfolds the full description and a "Voir le projet" button. Tapping again, or swiping to another screen, folds it.
- Round pause and sound buttons sit above the pill. Tapping the video also pauses it. Native controls go away, so seeking and volume do too.
- Swipe snapping, the screen dots and the current sound behavior stay.

**Contact (last screen).** Glass rows on yellow.

**Projects page.** One tall picture per project (the vertical poster), with a glass caption low enough not to hide the poster's text. The whole tile is the link.

**Project page.** The vertical video is fixed behind the page. A yellow glass sheet starts around mid-screen and scrolls up over it.

- The sheet holds, in order: title, description, buttons, stack, the existing text sections, gallery.
- The video autoplays in a loop and follows the visitor's sound choice from the feed. If the browser blocks sound, it plays muted until the first tap, like the feed.
- Back, pause and sound buttons stay fixed at the top, so they remain reachable while reading.

**About, 404 and the loaders.** Same layouts, new surfaces.

## Accessibility

- Text contrast at least 4.5:1, over every project video too.
- Reduced motion or data saving: no autoplay, no unfold animation, no entrance.
- Reduced transparency, or no backdrop blur: solid surfaces.
- The pill text is a real button with `aria-expanded`; folded content cannot be focused. Icon buttons have labels and 44px tap targets.

## Implementation notes

- Start again from `main`. The uncommitted seaside draft on `feat/liquid-glass` is dropped, including its edge-refraction directive.
- Surfaces are Tailwind utilities in `src/tailwind.css` replacing `bento-card`, `bento-card-ink` and `bento-frame`. Component names keep the `bento-` prefix: the layout is still a bento.
- The autoplay and sound fallback logic in `mobile-feed.ts` is shared with the project page instead of copied.
- Opacity animations on a glass element break its blur, so the tablet entrance becomes slide only.
- `theme-color` in `index.html` follows the new yellow.

## Done when

- Lint, build and tests pass. New tests cover the pill, the pause and sound buttons, the mobile "Projets" link and the project page video.
- Checked by eye in Chrome and Firefox, at 360px, 390px, 768px, 1280px and 1920px wide.
- Safari cannot be tested on this machine: check on a real iPhone before deploying.

## Out of scope

Edge refraction, new content or copy, the API placeholder, deployment.
