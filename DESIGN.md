---
name: Made of Stardust
description: A deep-space editorial site. Weight-460 sans headlines and glass cards over nebula glows and a live starfield.
colors:
  deep-space: "#0a0b14"
  nebula-slate: "#141729"
  orbit-line: "#272b45"
  starlight: "#ecebf5"
  moon-dust: "#9d9fb8"
  nebula-violet: "#a995ff"
  lilac-mist: "#d4c7ff"
  event-horizon: "#05060c"
  nebula-indigo: "#1a1442"
  glow-violet: "#7c5cff"
  glow-blue: "#3b6cff"
  glow-pink: "#d457c8"
  glow-cyan: "#35c8e8"
  glass-fill: "rgb(20 23 41 / .6)"
  glass-line: "rgb(255 255 255 / .12)"
  canvas-veil: "rgb(10 11 20 / .72)"
  instrument-guide: "#4db8ff"
  instrument-mark: "#ff1f1f"
  verdict-gold: "#ffe81f"
  verdict-green: "#2bf58c"
  verdict-lime: "#b4f52b"
  verdict-yellow: "#ffc51a"
  verdict-orange: "#ff7a14"
  verdict-red: "#ff1f1f"
  card-ink: "#081455"
typography:
  display:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "64px"
    fontWeight: 460
    lineHeight: 0.96
    letterSpacing: "-1.8px"
  heading-lg:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "49px"
    fontWeight: 460
    lineHeight: 1.2
    letterSpacing: "-1.32px"
  heading-sm:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "28px"
    fontWeight: 460
    lineHeight: 1.14
    letterSpacing: "-0.62px"
  lead:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 460
    lineHeight: 1.5
  label-bold:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 700
    lineHeight: 1.5
  body:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 460
    lineHeight: 1.5
  body-sm:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 460
    lineHeight: 1.5
rounded:
  small-buttons: "8px"
  shots: "12px"
  buttons: "16px"
  cards: "16px"
  pills: "999px"
spacing:
  "4": "4px"
  "8": "8px"
  "12": "12px"
  "16": "16px"
  "20": "20px"
  "24": "24px"
  "28": "28px"
  "32": "32px"
  "36": "36px"
  "40": "40px"
  "48": "48px"
  "64": "64px"
  "80": "80px"
  "96": "96px"
components:
  button-primary:
    backgroundColor: "{colors.lilac-mist}"
    textColor: "{colors.deep-space}"
    typography: "{typography.body}"
    rounded: "{rounded.buttons}"
    padding: "12px 20px"
    height: "48px"
  button-small:
    backgroundColor: "{colors.lilac-mist}"
    textColor: "{colors.deep-space}"
    typography: "{typography.body}"
    rounded: "{rounded.small-buttons}"
    padding: "6px 16px"
    height: "36px"
  nav-link:
    textColor: "{colors.starlight}"
    typography: "{typography.body}"
  text-link:
    textColor: "{colors.nebula-violet}"
    typography: "{typography.body}"
  card:
    backgroundColor: "{colors.nebula-slate}"
    textColor: "{colors.starlight}"
    rounded: "{rounded.cards}"
    padding: "24px"
  glass-card:
    backgroundColor: "{colors.glass-fill}"
    textColor: "{colors.starlight}"
    rounded: "{rounded.cards}"
    padding: "16px"
  demo-card:
    backgroundColor: "{colors.canvas-veil}"
    textColor: "{colors.starlight}"
    rounded: "{rounded.cards}"
    padding: "16px"
    width: "560px"
  status-pill:
    textColor: "{colors.lilac-mist}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.pills}"
    padding: "4px 12px"
  feature-band:
    backgroundColor: "{colors.nebula-indigo}"
    textColor: "{colors.starlight}"
  footer:
    backgroundColor: "{colors.event-horizon}"
    textColor: "{colors.starlight}"
    typography: "{typography.body-sm}"
    padding: "64px 0"
---

# Made of Stardust — Style Reference
> deep-space editorial

**Theme:** space, dark only

## Overview

The site pairs editorial layout with software UI. A near-black blue canvas holds quiet text, hairline borders and generous spacing. The hero carries the atmosphere: nebula glows over a star texture, with a few live stars twinkling and the occasional meteor. Product cards float over it as glass.

Headlines are set at weight 460, large and tightly tracked. Color is rationed. One lilac fill marks an action, one violet marks a link, and everything else is starlight or moon dust on the canvas. Depth comes from layering and backdrop blur, never from drop shadows.

The system was adopted on 2026-12-29, when the owner replaced the earlier printed star-chart design with a Superhuman-style reference re-coloured to a deep-space violet palette, set in Inter, with CSS nebula over the star texture. The live sky and the card-measuring demo were carried over; everything else from the earlier design is retired.

`PRODUCT.md` is the source of truth for copy and claims. This file covers appearance only. The implementation is `assets/site.css`.

## Tokens: Colors

| Name | Value | Token | Role |
|------|-------|-------|------|
| Deep Space | `#0a0b14` | `--color-deep-space` | Page canvas, and the label on lilac buttons |
| Nebula Slate | `#141729` | `--color-nebula-slate` | Card surfaces and raised UI; solid fallback for glass |
| Orbit Line | `#272b45` | `--color-orbit-line` | Hairline borders, card outlines, dividers |
| Starlight | `#ecebf5` | `--color-starlight` | Primary text, headings, icon strokes |
| Moon Dust | `#9d9fb8` | `--color-moon-dust` | Secondary text: bylines, dates, small print |
| Nebula Violet | `#a995ff` | `--color-nebula-violet` | Inline links only |
| Lilac Mist | `#d4c7ff` | `--color-lilac-mist` | Button fill, status pill, focus ring, text selection, the star mark, the compass diagram |
| Event Horizon | `#05060c` | `--color-event-horizon` | Footer ground |
| Nebula Indigo | `#1a1442` | `--color-nebula-indigo` | The one feature band (About) |

Starlight is also used at reduced strength, mixed with transparent: 85% for a lead paragraph and 70% for footer links. Moon Dust is the only separate secondary text color.

### Glass

Translucent colors for surfaces that float over a head. They are part of the palette.

| Name | Value | Token | Role |
|------|-------|-------|------|
| Glass fill | `rgb(20 23 41 / .6)` | `--glass-fill` | Fill of a glass card: Nebula Slate at 60% |
| Glass line | `rgb(255 255 255 / .12)` | `--glass-line` | Hairline on glass cards and around app icons |
| Canvas veil | `rgb(10 11 20 / .72)` | none; written as a 72% mix of Deep Space | Header tint once the page has scrolled, and the darker glass fill of the card-measuring demo |

### Glows

Decorative only, in the hero, the page head and the contact banner. Radial gradients at 20–34% opacity, never on UI surfaces or text. The hero and the banner use all four; a page head uses violet alone at 22%.

| Name | Value | Token |
|------|-------|-------|
| Violet glow | `#7c5cff` | `--glow-violet` |
| Blue glow | `#3b6cff` | `--glow-blue` |
| Pink glow | `#d457c8` | `--glow-pink` |
| Cyan glow | `#35c8e8` | `--glow-cyan` |

### Instrument colors

The card-measuring demo keeps the iOS app's own interface colors. They are declared on `.demo`, not on `:root`, and appear inside the demo and nowhere else.

| Name | Value | Token | Role |
|------|-------|-------|------|
| Guide blue | `#4db8ff` | `--guide` | Guides, knobs, crosshair, the knobs' ripple |
| Crop-mark red | `#ff1f1f` | `--mark` | Marks on the card's cut corners |
| Verdict gold | `#ffe81f` | `--v-gold` | A readout at 50/50 |
| Verdict green | `#2bf58c` | `--v-green` | Worse side 45 or more |
| Verdict lime | `#b4f52b` | `--v-lime` | 40 or more |
| Verdict yellow | `#ffc51a` | `--v-yellow` | 35 or more |
| Verdict orange | `#ff7a14` | `--v-orange` | 30 or more |
| Verdict red | `#ff1f1f` | `--v-red` | Under 30 |
| Card ink | `#081455` | `--card-ink` | The sample card's print ink, used only to edge the band of light |

A readout's color is computed from its own digits, so color and number cannot disagree. On paper the guides print in `#1a6fd0` and the readouts in the text color.

## Tokens: Typography

### Inter variable · `--font-inter`

The only typeface, self-hosted as a Latin subset at `assets/fonts/inter/inter-latin.woff2` with a 100–900 weight axis. It is preloaded on every page and falls back to the system sans.

- **Weights:** 460 for headlines, body, navigation and buttons; 700 for card names and footer headings; 600 for the wordmark and the demo's readouts, which go to 700 while their guide is held
- **Tracking:** negative on headings, 0 at 20px and below. The wordmark is the one exception at -0.01em
- **Figures:** tabular numerals in the demo's readouts
- **Wrapping:** headings balance; a lead wraps with `text-wrap: pretty`
- **Lead:** Starlight at 85%, at most 36em wide

### Type Scale

| Role | Weight | Size | Line Height | Letter Spacing | Token |
|------|--------|------|-------------|----------------|-------|
| caption | 460 | 12px | 1.5 | 0 | `--text-caption` (declared; no page uses it yet) |
| body-sm | 460 | 14px | 1.5 | 0 | `--text-body-sm` |
| body | 460 | 16px | 1.5 | 0 | `--text-body` |
| label-bold | 700 | 19px | 1.5 | 0 | `--text-label-bold` |
| lead | 460 | 19–20px | 1.5 | 0 | `--text-lead` |
| subheading | 460 | 26px | 1.3 | 0 | `--text-subheading` (declared; no page uses it yet) |
| heading-sm | 460 | 28px | 1.14 | -0.62px | `--text-heading-sm` |
| heading-lg | 460 | 49px | 1.2 | -1.32px | `--text-heading-lg` |
| display | 460 | 64px | 0.96 | -1.8px | `--text-display` |

Heading sizes are maximums, reached at 1200px. They scale with `clamp()`: on a 390px screen display is 40px, heading-lg 34px, heading-sm 24px and lead 19px. Tracking is set in `em` so it scales too.

Body and long prose are both 16px at 1.5. The byline under a title is 16px in Moon Dust. Buttons are 16px at line height 1.375.

## Tokens: Spacing and Shapes

**Base unit:** 4px. **Density:** comfortable.

### Spacing Scale

`--spacing-4`, `-8`, `-12`, `-16`, `-20`, `-24`, `-28`, `-32`, `-36`, `-40`, `-48`, `-64`, `-80`, `-96`. The number is the pixel value. Steps 28, 36, 80 and 96 are declared and not yet used by any rule.

### Border Radius

| Element | Value | Token |
|---------|-------|-------|
| small buttons | 8px | `--radius-small-buttons` |
| screenshots | 12px | `--radius-shots` |
| buttons | 16px | `--radius-buttons` |
| cards, glass, media | 16px | `--radius-cards` |
| pills | 999px | `--radius-pills` |

App icons use 22.37%, the iOS icon proportion, with a 1px Glass line outline drawn inside the edge.

### Shadows

None for depth. Borders and backdrop blur separate surfaces.

Two things use `box-shadow` or `text-shadow` and neither is elevation. Inside the demo, guides, knobs and readouts carry a two-layer bloom in their own color (6 and 16 figure units, 55% and 25%): it is the instrument's light, kept from the iOS app, and stays inside the demo. A focused guide knob shows a ring made of two spread shadows, 2px Deep Space then 2px Lilac Mist.

### Layout

- **Page max-width:** 1200px, with 24px side padding (16px under 640px)
- **Section gap:** 64px on phones to 96px on desktop
- **Card padding:** 24px on surface cards (16px under 640px), 16px on glass cards at every width
- **Copy rhythm:** 24px between the elements of a block of copy, 12px from a title to its byline, 32px above a button, 12px between the elements of a surface card
- **Prose measure:** 36em of 16px text, 576px, about 68 characters
- **Breakpoints:** 640px (gutter and card padding), 720px (card grid, header button, banner row, footer columns, screenshot width), 900px (two-column hero and band)
- **Page height:** the body is a column flex at least one window tall and `main` takes the free space, so the footer sits at the bottom of the window on a short page

## Components

### Navigation Header · `.site-header`
Sticky, 64px tall, with `backdrop-filter: blur(12px)`. Lilac star mark and name left, links at 16px weight 460 with 32px gaps, small button right. It is clear at the top of the page. The Canvas veil tint and a 1px Orbit Line border fade in over the first 64px of scroll, and are always present where scroll timelines are unsupported and under reduced motion. Under 720px the button is dropped. The gaps between the links close from 32px to 4px as the screen narrows from 431px to 375px, and each link stays a 44px target. The wordmark's text gives way to the star when space runs out, and stays available to screen readers. Header links are not underlined at rest; the underline fades in on hover. The wordmark is never underlined.

### Primary Button · `.btn .btn--primary`
Lilac Mist `#d4c7ff` fill, Deep Space `#0a0b14` label, 16px weight 460, 16px radius, 48px tall, padding 12px 20px. On hover the fill moves toward Starlight (60% lilac, 40% Starlight) over 0.2s; pressed, it scales to .98. Never underlined. Lilac is the only button fill in the system. There is no ghost or outlined button any more; the secondary actions that ship are text links.

### Small Button · `.btn .btn--small`
The same fill and label at 8px radius, padding 6px 16px. Used in the header. 36px tall, or 44px on touch screens.

### Glass App Card · `.glass .app-card`
Glass fill over `backdrop-filter: blur(12px)`, 1px Glass line border, 16px radius, 16px padding, no shadow. Holds a 56px app icon, the app name at 19px weight 700 linking to its page, the approved description at 16px, an optional status pill and a "Learn more" link, with 12px between them. The name is Starlight and not underlined at rest. "Learn more" sits at the bottom of the card, so the links of a row line up. It floats over the hero and is the system's signature move. Solid Nebula Slate where backdrop-filter is unsupported.

### Hero Card and Hero Icon · `.hero-card.glass`, `.hero-icon`
The glass card in a split hero, at most 560px wide. On the Social Medium page it holds the app icon alone: 60% of the card's width up to 280px, at the iOS icon radius with the Glass line outline, and a 32–72px margin so the card is more than a frame.

### Surface Card · `.card`
Nebula Slate, 1px Orbit Line border, 16px radius, 24px padding (16px under 640px), 12px between its elements. For content on the plain canvas. `.card-grid` sets cards two across from 720px, 24px apart (one column, 16px apart, below). A card of text inside a `.section-stack` is capped at the prose measure plus its padding.

### Status Pill · `.pill`
Lilac Mist text at 14px on lilac at 12% opacity, 999px radius, with a small ring before the text. States a fact such as "Coming soon to the App Store". Not a button.

### Text Link
Nebula Violet at the size and weight of the text around it, with the underline 0.2em below the baseline. A link in running text (a paragraph, a list item, prose or a surface card, inside `main`) is underlined at rest at half strength, and the underline goes to full over 0.2s on hover. Links that are already set apart are not underlined at rest and gain the underline on hover: header links, footer links, the app name in a card and `.learn-more`. `.learn-more` is the standalone violet link with a 44px target. Buttons and the wordmark are never underlined.

### Focus and Selection
Keyboard focus is a 2px Lilac Mist outline, 3px off the element. Selected text is Deep Space on Lilac Mist.

### Hero · `.hero`
Full-bleed star texture and nebula glows that fade into the canvas over the lower 45%. It runs up under the sticky header, so the sky starts at the top of the window. `.hero--center` centers the headline, lead and button in a column at most 820px wide, with the app cards beneath in a grid at most 960px wide. `.hero--split` puts copy left and a glass card right from 900px, 64px apart and centered on each other. Below 900px they stack 48px apart and the card sits at the left edge, in line with the copy, at full width up to 560px. A status pill in the copy keeps its own line.

### Card-Measuring Demo · `.demo`, `.measure`
The product UI, in the hero card of the Grade Expectations page: `.hero-card.glass.demo`. `.demo` is a glass card with a darker fill, the Canvas veil instead of the Glass fill, because red verdict text over the hero's glows needs it to reach 4.5:1. It declares the instrument colors, is at most 560px wide, and is centered in its column from 900px.

Inside is a sample trading card with four draggable guides, live T/B and L/R centering ratios, and the centering grade each of PSA, BGS and CGC allows. The figure is drawn in its own units and scales as one object with the card's width. Readouts are Inter weight 600 with tabular figures, in their verdict color with the bloom; the "Centering" label and the caption are Starlight with no glow. The card stays labeled "Sample card". Under 340px of inner width the grades move to one line under the caption, so no text falls below 14px.

Motion, all of it off under reduced motion except color and weight feedback: the card fades up from scale .96 over 0.5s; the guides take one reading on load and settle on the card's printed border; one band of light then sweeps the card in 700ms. Until a guide is first taken, a ring ripples off one knob at a time. A guide's line and knob thicken over 0.12s on hover, focus and drag. With a mouse the figure tilts up to 8° toward the pointer with a spot of light on the card, and lies flat whenever a guide is hovered, focused or dragged. On other inputs it tips back up to 6° as it scrolls out. Guides have a 24px hit area, 44px on touch screens, and work from the keyboard.

### Dark Feature Band · `.band`
Full-bleed Nebula Indigo, used once per page at most. The home page uses it for About: compass diagram and star on the left in lilac line, heading and paragraph on the right. Under 900px the art comes first, at most 280px wide.

### Gradient Banner · `.banner`
A bordered 16px-radius container with four soft glows on the canvas, as wide as the page container and padded 24–64px. The home page uses it for Contact: heading and sentence left, button right from 720px; stacked and left-aligned below that.

### Page Head and Prose · `.page-head`, `.prose`
For support, privacy and other reference pages. A short head with star texture and a faint violet glow holds a 49px title, a Moon Dust byline and a lead. The lead is capped at 28.8em, which at its 20px is the same 576px as the prose column below it. Below, one column 36em wide, about 68 characters: 28px section headings, 16px text at 1.5, sections divided by 1px Orbit Line and 40px of space on each side. Paragraphs and lists sit 16px apart, list items 8px apart with Moon Dust markers. Links are underlined at rest, as in all running text.

### Section Stack · `.section-stack`
Several short sections inside one `.section`, set closer together than full sections: 64–80px apart, with 24px between the elements of each. The Grade Expectations page uses it for its feature sections, each a 49px heading, a lead and a media card, followed by one surface card of text held to the prose measure.

### Media · `.media-card`, `.shots`
Videos sit in a 16px-radius bordered card at 1920:886 and play only when started. iPhone screenshots form a horizontal scroll-snap strip, 12px apart, each with a 1px Orbit Line border at 12px radius: 240px wide from 720px and 150px below. The strip's scrollbar is Orbit Line on a clear track.

### Footer · `.site-footer`
Full-bleed Event Horizon with 64px padding and a 1px Orbit Line border along its top. Link columns (Apps, Support, Legal, Studio), four across from 720px and two below. Headings 14px weight 700, links 14px at 70% Starlight, 12px apart; full Starlight on hover, with the underline fading in. The link to the current page is marked with `aria-current` and shown in full Starlight. On touch screens the space between links becomes part of each link, for 45px targets. Copyright and the non-affiliation line sit in Moon Dust beneath a hairline.

## Resolved Inconsistencies

The source reference disagreed with itself on several points. These are the answers.

- **Primary button:** lilac `#d4c7ff` fill with a `#0a0b14` label, 16px radius, 48px tall. Not a pill, not a dark fill.
- **Small button:** the same fill at 8px radius, without an outline.
- **Section headings:** 49px at 1.2 line height with -1.32px tracking.
- **Body line height:** 1.5, not 1.2.
- **Violet and lilac:** violet is for links, lilac is for fills, focus and status.
- **Prose size:** 16px, the body size. Not 17px.
- **Secondary button:** none. The reference's ghost button was removed during the build.
- **Link underline:** present at rest in running text, at half strength. Not hover-only.

## Do's and Don'ts

### Do
- Use weight 460 for every headline at 28px and above.
- Set body text in Starlight `#ecebf5` on Deep Space `#0a0b14`.
- Use Lilac Mist `#d4c7ff` as the single button fill.
- Reserve Nebula Violet `#a995ff` for links.
- Float product UI on glass at 16px radius and let the sky provide depth.
- Keep tracking tight on headings and at zero on body text.
- Underline links in running text at rest, at half strength, and bring the underline to full on hover.
- Hold running text to the prose measure, 36em of 16px text, including a lead above a prose column and a card of text in a section stack.
- Mark the current page's footer link with `aria-current`.
- Respect reduced motion: stars hold still at 60% opacity, meteors stop, the page cross-fade and the press scale are off, and what remains is color feedback.

### Don't
- Do not set headlines at weight 700.
- Do not add drop shadows to cards. The bloom on the demo's guides and readouts is the instrument's light and stays inside the demo.
- Do not add another accent color. Instrument colors stay inside the demo.
- Do not center running text longer than a short lead. Left-align descriptions.
- Do not use pure `#000000` for a surface or `#ffffff` for text. White appears only as the 12% Glass line.
- Do not use Nebula Indigo `#1a1442` for cards or components.
- Do not put glows behind long text or on cards.
- Do not invent customers, ratings, prices or dates to fill a section.

## Surfaces

| Level | Name | Value | Purpose |
|-------|------|-------|---------|
| 0 | Deep Space | `#0a0b14` | Page canvas |
| 1 | Nebula Slate | `#141729` | Cards |
| 2 | Glass | `rgb(20 23 41 / .6)` | Cards floating over a hero |
| 2 | Demo glass | `rgb(10 11 20 / .72)` | The card-measuring demo's card, darker so its readouts stay legible |
| 3 | Nebula Indigo | `#1a1442` | Feature band |
| 4 | Event Horizon | `#05060c` | Footer |

## Imagery

The sky is made in CSS: radial nebula glows blended over a tiled star texture (`assets/plates/sky-texture-black.png`) and masked away toward the bottom edge of the head. `assets/sky.js` adds 6 to 28 four-point Starlight stars, 10–20px, that twinkle on periods of 2.5 to 7s, and a meteor every 7 to 16s while the head is in view. Stars and meteors are placed clear of text, buttons, cards and pictures, the same on every visit to a page, and never add scroll width. Under reduced motion the stars are still and there are no meteors.

There is no photography, stock illustration or 3D render. The other images are product evidence: app icons, screenshots, screen recordings and the demo's sample card (`assets/plates/sample-card.png`). The star mark and the compass diagram are inline SVG.

Retired with the earlier design and no longer in the repository: the Poltawski Nowy typeface, the engraved plates (clouds, constellations, galaxy, planet limb and the blue sky texture), `assets/hero.css` and `assets/grade-expectations.css`. `assets/site.css` is the one stylesheet.

## Layout

Home runs in this order: hero with app cards, About band, Contact banner, footer. App pages open with a split hero, then left-aligned sections. Reference pages open with a page head, then one prose column. The hero, band and footer reach the full viewport width; everything else sits in the 1200px container. Navigation is the single sticky header, with no sidebar or menu drawer. Layout is normal flow, grid and flex, and must not scroll sideways from 360px up.

The Grade Expectations page follows its hero with a section stack: three feature sections with a recording each, the iPhone screenshot strip, and a card of text. The Social Medium page follows its hero with a grid of four surface cards. The 404 page is a page head alone, and the footer still sits at the bottom of the window.

Pages cross-fade into each other over 0.22s, and in-page links scroll smoothly; both are off under reduced motion. A short print block sets dark text on white, hides the sky, glows and navigation, outlines buttons, and prints the demo flat.

## Agent Prompt Guide

**Quick Color Reference**
- canvas: `#0a0b14`
- text: `#ecebf5`
- secondary text: `#9d9fb8`
- border: `#272b45`
- card surface: `#141729`
- link: `#a995ff`
- primary action: `#d4c7ff` with `#0a0b14` label
- feature band: `#1a1442`
- footer: `#05060c`
- glass fill: `rgb(20 23 41 / .6)`, glass line: `rgb(255 255 255 / .12)`

**Example Component Prompts**

1. *Primary button*: `#d4c7ff` background, `#0a0b14` label at 16px weight 460, 16px radius, 48px tall, no visible border or shadow, no underline.
2. *Glass app card*: `rgb(20 23 41 / .6)` with a 12px backdrop blur, 1px `rgb(255 255 255 / .12)` border, 16px radius and padding. 56px icon, name at 19px weight 700 `#ecebf5`, description at 16px weight 460, "Learn more" in `#a995ff`.
3. *Header*: sticky, 64px, 12px backdrop blur. Star mark and name left, links at 16px weight 460 with 32px gaps, small lilac button right. 1px `#272b45` border fades in on scroll.
4. *Feature band*: full-bleed `#1a1442`, two columns. Line diagram left in `#d4c7ff`, 49px weight 460 heading and text in `#ecebf5` right.
5. *Footer*: full-bleed `#05060c`, 1px `#272b45` top border, 64px padding, 1200px content. Four link columns, 14px weight 700 headings, 14px links at 70% `#ecebf5`, 12px between links, the current page's link at full `#ecebf5`.
6. *Reference page*: page head with a 49px weight 460 title, a `#9d9fb8` byline and a 20px lead at most 576px wide; below it one 576px column of 16px text at 1.5 with 28px headings, links in `#a995ff` underlined at half strength.

## Quick Start

### CSS Custom Properties

```css
:root {
  color-scheme: dark;

  /* Colors */
  --color-deep-space: #0a0b14;
  --color-nebula-slate: #141729;
  --color-orbit-line: #272b45;
  --color-starlight: #ecebf5;
  --color-moon-dust: #9d9fb8;
  --color-nebula-violet: #a995ff;
  --color-lilac-mist: #d4c7ff;
  --color-event-horizon: #05060c;
  --color-nebula-indigo: #1a1442;

  /* Glows, decorative only */
  --glow-violet: #7c5cff;
  --glow-blue: #3b6cff;
  --glow-pink: #d457c8;
  --glow-cyan: #35c8e8;

  /* Glass */
  --glass-fill: rgb(20 23 41 / .6);
  --glass-line: rgb(255 255 255 / .12);

  /* Typography */
  --font-inter: "Inter", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --font-weight-w460: 460;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;

  --text-caption: 12px;
  --text-body-sm: 14px;
  --text-body: 16px;
  --leading-body: 1.5;
  --text-label-bold: 19px;
  --text-lead: clamp(1.1875rem, 1.16rem + .11vw, 1.25rem);
  --text-subheading: 26px;
  --leading-subheading: 1.3;
  --text-heading-sm: clamp(1.5rem, 1.38rem + .5vw, 1.75rem);
  --leading-heading-sm: 1.14;
  --tracking-heading-sm: -.022em;
  --text-heading-lg: clamp(2.125rem, 1.675rem + 1.85vw, 3.0625rem);
  --leading-heading-lg: 1.2;
  --tracking-heading-lg: -.027em;
  --text-display: clamp(2.5rem, 1.78rem + 2.96vw, 4rem);
  --leading-display: .96;
  --tracking-display: -.028em;

  /* Spacing */
  --spacing-4: 4px;
  --spacing-8: 8px;
  --spacing-12: 12px;
  --spacing-16: 16px;
  --spacing-20: 20px;
  --spacing-24: 24px;
  --spacing-28: 28px;
  --spacing-32: 32px;
  --spacing-36: 36px;
  --spacing-40: 40px;
  --spacing-48: 48px;
  --spacing-64: 64px;
  --spacing-80: 80px;
  --spacing-96: 96px;

  /* Radii */
  --radius-small-buttons: 8px;
  --radius-shots: 12px;
  --radius-buttons: 16px;
  --radius-cards: 16px;
  --radius-pills: 999px;

  /* Layout */
  --page-max-width: 1200px;
  --page-gutter: 16px; /* 24px from 640px */
  --header-height: 64px;
  --section-gap: clamp(64px, 48px + 4vw, 96px);
  --card-padding: 16px; /* 24px from 640px */
}
```
