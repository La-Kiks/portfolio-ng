---
name: Kilian Audroin Portfolio
description: Clear liquid glass on sunlit yellow, with the work in motion behind it.
colors:
  accent: "#ffd84d"
  page: "#ffd966"
  sun-high: "#ffe88f"
  sun-mid: "#ffd23f"
  sun-low: "#ffc21f"
  ink: "#1a1712"
  ink-soft: "#453c2b"
  solid: "#fff3c7"
typography:
  display:
    fontFamily: "'Bricolage Grotesque', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: "min(3.5rem, 17.5cqi)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.045em"
  headline:
    fontFamily: "'Bricolage Grotesque', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: "3rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.03em"
  title:
    fontFamily: "'Bricolage Grotesque', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  lead:
    fontFamily: "'Bricolage Grotesque', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: "clamp(1.125rem, 2.6vw, 1.4rem)"
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: "-0.015em"
  body:
    fontFamily: "'Bricolage Grotesque', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "'Bricolage Grotesque', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
rounded:
  inner: "1.1rem"
  tile: "1.6rem"
  sheet: "2rem"
  pill: "999px"
spacing:
  chip-gap: "0.5rem"
  page: "1rem"
  grid-gap: "1.25rem"
  page-wide: "1.5rem"
  tile: "1.5rem"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.accent}"
    rounded: "{rounded.pill}"
    padding: "0.75rem 1.375rem"
  button-secondary:
    backgroundColor: "rgb(255 255 255 / 0.4)"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.75rem 1.375rem"
  nav-link:
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.75rem 1.125rem"
  nav-link-hover:
    backgroundColor: "rgb(255 255 255 / 0.35)"
  carousel-arrow:
    backgroundColor: "rgb(255 255 255 / 0.4)"
    size: "2.875rem"
  carousel-arrow-hover:
    backgroundColor: "rgb(255 255 255 / 0.75)"
  reel-button:
    textColor: "{colors.ink}"
    size: "2.875rem"
  chip:
    backgroundColor: "rgb(255 255 255 / 0.5)"
    rounded: "{rounded.pill}"
    padding: "0.2rem 0.75rem"
  tile:
    textColor: "{colors.ink}"
    rounded: "{rounded.tile}"
    padding: "{spacing.tile}"
  tile-ink:
    backgroundColor: "rgb(26 23 18 / 0.92)"
    textColor: "{colors.accent}"
    rounded: "{rounded.tile}"
---

# Design System: Kilian Audroin Portfolio

## Overview

**Creative North Star: "The Sunlit Pane"**

Clear glass on warm yellow light. The page is one uninterrupted field of sun, and every tile is a pane set into it: almost transparent, barely blurred, visible mainly by the light along its rim and the soft shadow below. The mood is bright, open and calm.

The color and movement come from the work. Project videos and photos are the only busy things on screen, so the interface around them stays quiet: one typeface, one hue, ink for text and for the next step.

It rejects four looks: the thick borders and hard offset shadows it replaced, dark tech glass with blue-purple glows, the flat white corporate CV, and the angular neon of esports branding. The coaching story is told in this same sunlit voice.

**Key Characteristics:**

- A plain yellow gradient with nothing behind the glass
- Panes defined by rim light and soft amber shadow
- Ink pills with yellow text for main actions
- Heavy, tightly tracked Bricolage Grotesque headings
- A bento grid from 600px up, full-screen media below

## Colors

One hue of sunlight, one warm near-black, and white used only as light.

### Primary

- **Sunlight** (#ffd84d): the yellow that marks actions. Text on ink, the loaders, and the solid stand-in for glass over media.
- **Sunlight Field** (#ffe88f to #ffd23f at 55% to #ffc21f, at 160deg): the page background, on a fixed layer behind everything.
- **Sunlight Page** (#ffd966): the flat color under the field, seen on overscroll.

### Neutral

- **Ink** (#1a1712): a very dark warm brown. Headings, main text, primary buttons, focus outlines, and the base behind videos.
- **Soft Ink** (#453c2b): descriptions and long text.
- **Solid Pane** (#fff3c7): replaces clear glass when blur is unsupported or the visitor asks for less transparency.

White appears only with transparency: the glass fill, the rim, insets and chips.

### Named Rules

**The Clear Air Rule.** Nothing sits behind the glass except the sunlight field or real project media. No blobs, shapes or patterns.

**The Ink Points Rule.** On yellow, an ink fill marks the next step: a primary button, the Contact tile, the play hint. If a second ink element on a tile isn't an action, it shouldn't be ink.

## Typography

**Display, Body and Label Font:** Bricolage Grotesque, self-hosted as a variable font (200 to 800), with the system sans-serif as fallback.

One family does everything. Its heavy weights carry the personality; the tight tracking makes headings read as solid shapes against the glass.

### Hierarchy

- **Display** (800, min(3.5rem, 17.5cqi), 0.92): the landing title only, sized from its tile so "Développeur" stays on one line. The mobile contact title uses 1.875rem, and the intro title at most that.
- **Headline** (800, 3rem, 1): project page titles. 2.25rem below 768px, 2rem in the mobile sheet. The carousel heading uses 2rem.
- **Title** (800, 1.5rem, 1.05): project cards and the gallery heading. Detail card titles drop to 1.25rem, the mobile pill to 1.1875rem. The carousel's project title is 700, and 1.75rem where its tile has height to spare.
- **Lead** (500, clamp(1.125rem, 2.6vw, 1.4rem), 1.35): the landing description.
- **Body** (400, 1rem, 1.55): long text, in Soft Ink. Short descriptions tighten to 1.4 or 1.45, and project introductions stop at 60ch.
- **Label** (600, 0.875rem): chips. Buttons use 700 at body size.

### Named Rules

**The Tight Heading Rule.** Tracking tightens as size grows: about -0.02em at 1.25rem, -0.03em from 1.5rem, -0.045em at display size. Body text is never tracked.

## Layout

The landing is a bento grid with 1.25rem gaps:

- **Below 600px:** no grid. Home is a full-screen, snap-scrolling feed: intro, one screen per project, contact.
- **600px to 1023px:** two columns that scroll.
- **1024px and up:** four columns, at most 90rem wide. Title and portrait sit over the description on the left, and the carousel takes the right half. When the window is at least 650px tall, the grid fills it without scrolling.

**Fluid root.** From 1024px the root size is `clamp(14px, calc(6px + min(1.1vh, 0.625vw)), 30px)`, so every rem scales with the screen, from small laptops to 4K. Below that, the browser default applies.

**Spacing.** Page margins are 1rem, then 1.5rem from 768px. Tiles have 1.5rem of padding, 2rem when they hold a page title. Project pages switch to two columns at 768px, and the project list goes from one to two columns at 600px and three at 1024px, with the first project twice as wide from 600px up.

**Mobile project page.** The vertical video stays fixed behind, and a sheet starts 56% of the way down the screen and scrolls up over it.

## Elevation & Depth

Depth comes from glass: blur, a lit rim and one soft shadow tinted amber. Every tile floats at the same height, and hovering never changes a shadow.

### The panes

- **Clear glass** (`glass`): a faint white gradient at 150deg (34%, 6%, 20%), with `blur(3px) brightness(1.04)`. For tiles on yellow.
- **Tinted glass** (`glass-media`): yellow at about 95% opacity, with `blur(12px) saturate(170%)`. For anything over a photo or video.
- **Ink glass** (`glass-ink`): Ink at 92%. For the Contact tile.
- **Glass frame** (`glass-frame`): a rim drawn over a picture.
- **Glass inset** (`glass-inset`): white at 40%, for small pieces laid on a tile.

### Shadow Vocabulary

- **Drop** (`0 1rem 2rem -0.6rem rgb(120 80 0 / 0.45)`): under every tile on yellow.
- **Media drop** (`0 0.6rem 1.6rem -0.5rem rgb(0 0 0 / 0.45)`): under tinted glass.
- **Rim** (`inset 1.5px 1.5px 1px -0.5px rgb(255 255 255 / 0.9), inset -1.5px -1.5px 1px -0.5px rgb(255 255 255 / 0.5)`): the lit edge of small pieces.
- **Inner glow** (`inset 0 0 1.2rem rgb(255 255 255 / 0.45), inset 0 -1.5rem 2rem -1.5rem rgb(160 100 0 / 0.25)`): inside clear glass.

### Named Rules

**The Two Panes Rule.** Clear glass on yellow, tinted glass over media. Clear glass over a picture makes text unreadable.

**The Unbroken Glass Rule.** Glass and its parents move by transform only. Animating opacity, filter, mask or clip-path on them cuts the blur off from the page behind.

## Shapes

Everything is rounded and nothing is outlined. Tiles have generous corners (1.6rem), pictures and captions inside them slightly smaller ones (1.1rem), and the mobile sheet and project pill larger ones (2rem). Buttons and chips are full pills; icon buttons are circles.

The edge of a pane is a 1.5px gradient of white light, brightest at the top left and bottom right. It replaces borders.

## Components

There are no form fields, disabled states or dialogs in the app yet.

### Buttons

Solid, confident pills that swell slightly when touched.

- **Primary:** Ink fill, Sunlight text, bold, 0.75rem by 1.375rem padding, with a faint lit rim.
- **Secondary:** clear white inset, Ink text, same shape.
- **States:** grows to 1.03 on hover and shrinks to 0.98 when pressed, over 250ms. Focus is a 2px Ink outline, offset by 2px. Reduced motion removes the scaling.
- **Icon:** link buttons end with an arrow rotated to point up and right.

### Chips

Quiet white pills (50%) for technologies. They are never clickable.

### Cards / Containers

Clear panes that let the sun through.

- **Tile:** clear glass, 1.6rem corners, 1.5rem padding.
- **Project card:** the whole card is one link: picture, title, description, chips. It grows to 1.01 on hover, and its focus outline is offset by 6px.
- **Mobile project card:** the vertical poster is the card, with a tinted glass caption near the bottom and no chips.

### Navigation

A single glass bar: the name on the left, pages on the right.

- **Links:** Ink text at 500, with a white wash (35%) on hover.
- **Current page:** bold and underlined, not clickable. Hidden on mobile.
- **Main link:** an ink pill.
- **Over the mobile portrait:** the bar switches to tinted glass.

### Contact tiles

A row of glass links with an icon, a label and an arrow. The first, Contact, is ink. They grow to 1.02 on hover.

### Project carousel

The landing's largest tile. A poster plays a muted loop on hover, with an ink play hint that fades once it starts. Stretching dots and round inset arrows, side by side at the top, move between projects.

- **Picture:** always 16:9 and never cropped. When the tile is short, the picture gets narrower.
- **Details:** title, a two-line description, and chips for the project's first four technologies.

### Project reel

The mobile feed's signature: a full-width vertical video from the top, its own blurred poster filling the space below.

- **Controls:** round tinted pause and sound buttons, 2.875rem wide.
- **Pill:** tinted glass with the title, one line of text and a round ink arrow. Tapping the text unfolds the full description and the technology chips over 400ms.
- **Intro card:** the first screen's tinted card ends with two buttons: an ink one that jumps to the contact screen, and a clear one for the CV.

## Do's and Don'ts

### Do:

- **Do** take colors, shadows and radii from `portfolio/src/tailwind.css`, surfaces from its `glass` utilities, and the Sunlight Field from `portfolio/src/styles.scss`.
- **Do** keep text contrast at 4.5:1 or better, over every project video too.
- **Do** give every motion a reduced-motion version, and every pane a solid fallback.
- **Do** make icon buttons at least 44px wide, with a label.
- **Do** use `cubic-bezier(0.16, 1, 0.3, 1)` for interface motion.
- **Do** let project media be the only busy thing on screen.

### Don't:

- **Don't** bring back solid borders or hard offset shadows.
- **Don't** use dark backgrounds, blue-purple gradients, neon glows or floating color blobs.
- **Don't** flatten it into a corporate CV: no white pages, grey cards or skill percentage bars.
- **Don't** dress the coaching story in gamer style: no angular shapes, aggressive type or neon.
- **Don't** put clear glass over a photo or video.
- **Don't** fade glass in or out.
- **Don't** add a second typeface or hue.
