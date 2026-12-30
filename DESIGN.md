---
name: Made of Stardust
description: One star-chart plate printed white on a black stage, on which a trading card is measured like a plotted star.
colors:
  ink: "#000000"
  chalk: "#f2f2f7"
  guide: "#4db8ff"
  mark: "#ff1f1f"
  control: "#3d8bff"
  verdict-gold: "#ffe81f"
  verdict-green: "#2bf58c"
  verdict-lime: "#b4f52b"
  verdict-yellow: "#ffc51a"
  verdict-orange: "#ff7a14"
  verdict-red: "#ff1f1f"
  ground: "#050505"
typography:
  display:
    fontFamily: "'Poltawski Nowy', Georgia, 'Times New Roman', serif"
    fontSize: "84px"
    fontWeight: 400
    lineHeight: 1.024
  headline:
    fontFamily: "'Poltawski Nowy', Georgia, 'Times New Roman', serif"
    fontSize: "68px"
    fontWeight: 400
    lineHeight: 1.176
  title:
    fontFamily: "'Poltawski Nowy', Georgia, 'Times New Roman', serif"
    fontSize: "45px"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.015em"
  body:
    fontFamily: "'Poltawski Nowy', Georgia, 'Times New Roman', serif"
    fontSize: "29px"
    fontWeight: 400
    lineHeight: 1.266
    letterSpacing: "-0.015em"
  label:
    fontFamily: "'Poltawski Nowy', Georgia, 'Times New Roman', serif"
    fontSize: "29px"
    fontWeight: 400
    lineHeight: 1.2
  readout:
    fontFamily: "'Poltawski Nowy', Georgia, 'Times New Roman', serif"
    fontSize: "30px"
    fontWeight: 500
    lineHeight: 1.333
  scale:
    fontFamily: "'Poltawski Nowy', Georgia, 'Times New Roman', serif"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1
  reference:
    fontFamily: "'Poltawski Nowy', Georgia, 'Times New Roman', serif"
    fontSize: "22px"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  button: "12px"
  mark: "50%"
spacing:
  hairline: "1px"
  rule: "2px"
  spine: "76px"
  axis-gutter: "96px"
  text-inset: "146px"
  masthead: "70px"
  band: "168px"
  colophon: "96px"
  portrait-inset: "32px"
components:
  button-primary:
    backgroundColor: "transparent"
    textColor: "{colors.control}"
    rounded: "{rounded.button}"
    width: "318px"
    height: "67px"
  button-primary-hover:
    backgroundColor: "{colors.control}"
    textColor: "{colors.ink}"
  nav-link:
    textColor: "{colors.chalk}"
    typography: "{typography.label}"
  status-mark-open:
    backgroundColor: "transparent"
    rounded: "{rounded.mark}"
    size: "29px"
  axis-ring:
    backgroundColor: "{colors.ink}"
    rounded: "{rounded.mark}"
    size: "18px"
  readout:
    textColor: "{colors.verdict-green}"
    typography: "{typography.readout}"
  readout-perfect:
    textColor: "{colors.verdict-gold}"
    typography: "{typography.readout}"
  band-heading:
    textColor: "{colors.chalk}"
    typography: "{typography.headline}"
  policy-text:
    textColor: "{colors.chalk}"
    typography: "{typography.reference}"
---

# Design System: Made of Stardust

## Overview

**Creative North Star: "The Printed Star-Chart Plate"**

The whole site is a single plate from a star atlas, printed white on black: a black stage carrying a tiled field of stars and print mottle, chalk-white engraving and lettering, and a coordinate system that runs the full height of the sheet. A trading card sits on the plate and is measured the way a star is plotted, with lit blue guides and ratio readouts that take the colour of their verdict. The colours are those of the studio's iOS app, so the page and the app read as one instrument. The measurement is demonstrated on the page; nothing is explained with feature cards or a phone mockup.

Every size and position on the desktop plate is a multiple of one comp-pixel unit, so the plate scales as a print does: proportions never reflow, they enlarge. The plate is set three times, on three artboards. From 1060px it is the 1536-unit landscape plate. From 561 to 1059px it is re-set on a 640-unit tablet artboard: one column up to 640px, and from 641px a two-column hero with the figure on the left and the lettering on the right. At 560px and below it is a 390-unit portrait sheet with text in a flowing column. On the two smaller plates the measurement figure keeps its own coordinates and is scaled as one object.

The plate develops, the instrument takes its reading, and afterwards the sky stays quietly alive and answers the visitor. This grammar replaced "the plate moves once" at the owner's request: "it doesnt really feel polished. the website feels static. Make it more animated, responsive." On the homepage, once per load and in about two and a half seconds, the chart rings spread and glow from the card, the card develops, the app title is ruled in from the left, the byline, description, status and button fade in one after another, the plates come out like stars at dusk and the horizon is drawn; then the four guides sweep in over the card like calipers and draw back onto its printed border while the readouts recompute, and one band of light sweeps the card's face. After that, motion is either ambient or an answer. Ambient: the rings turn once in 150 seconds, small chalk stars twinkle on every page, a meteor crosses open sky every 7 to 16 seconds, the coming-soon ring ripples, the clouds drift, and a control-blue ring ripples off the guide knobs until the first touch. Answer: under a mouse or trackpad the plates shift at their own depths and the card tilts under a point of light; under touch the card tips back as it scrolls away and the light sweeps it again when it returns; on scroll each band is ruled, plotted and revealed, finishing before the band is fully in view. Reference pages share the sky, the pointer depth and the plotted section rings, and their text is never delayed. It is all plain CSS and script with no libraries and no canvas: transform, translate, scale, opacity and clip-path, plus three registered custom properties. Scroll-linked effects use CSS scroll timelines and are simply absent where unsupported. Under reduced motion none of it runs: the page is whole at every scroll position, the stars are still points, and only colour, weight and thickness feedback, the reading mark and the page cross-fade remain.

**Key Characteristics:**
- One stage colour, one line colour, and one colour family for each working role: instrument, controls, verdict. No tints, no gradients, no surfaces.
- One typeface for everything, upright for names and controls, italic for the running voice.
- Geometry in comp units on three artboards: a 1536-unit landscape plate, a 640-unit tablet plate (561 to 1059px) and a 390-unit portrait plate (560px and below).
- Hairline rules, ticks and degree labels are the layout's structure, not decoration laid over it.
- Flat. Depth comes from engraved rasters and line weight, never from shadow. The instrument and the lit button glow; that is light, not lift.
- State is carried by plotted marks, not by badges or pills.
- One authored entrance, on the homepage. After it the sky is faintly alive and the instrument answers the hand; nothing loud keeps running.

## Colors

A black stage, a chalk line, and one colour family for each working role: instrument, controls, verdict. Every colour is taken from the studio's iOS app (the canon anchors of its `AppPalette.Canon`), so the page and the app share one palette.

### Primary
The instrument.
- **Kenobi Blue** (`guide`): the instrument's light. The four draggable guides and their knobs, the dashed crosshair, its centre ring and its arrowheads. Guides and knobs carry the saber glow.
- **Sith Red** (`mark`): the crop marks on the card's cut corners, the app's corner-handle red. Flat.

### Secondary
The controls.
- **Jedi Blue** (`control`): what the visitor operates, and what tracks the visitor. The outline and label of the primary button and its fill when lit, the focus outline, the text-selection fill, the reading mark on the spine, the ring that ripples off a knob to invite a first touch, and the outer ring of a keyboard-focused knob.

### Tertiary
The verdict.
- **The verdict ladder** (`verdict-gold`, `verdict-green`, `verdict-lime`, `verdict-yellow`, `verdict-orange`, `verdict-red`): the colour of a readout, taken from the worse side of its ratio as displayed. **Crawl Gold** at exactly 50/50; **Luke Green** when the worse side is 45 or more; **Lime** from 40; **Temple Yellow** from 35; **Kestis Orange** from 30; **Sith Red** below 30. The script sets the colour with the digits on every write. Without script the stylesheet's own fallbacks show T/B in gold and L/R in green, which is what the resting figure reads. `verdict-red` is the same anchor as `mark`.

### Neutral
- **Stage Black** (`ink`): the ground of the whole sheet, edge to edge, carrying a tiled texture of stars and print mottle. Also the label on the filled button, the fill inside axis rings so they punch through the spine, the text colour of a selection, the browser theme colour and the favicon's tile. Browser furniture follows the ground: the page declares a dark colour scheme and the scrollbar runs a thumb mixed from chalk and ink (45% chalk) on an ink track. That thumb belongs to the browser, not to the plate; do not use the mix on the sheet.
- **Ahsoka White** (`chalk`): all type, all rules, ticks, rings, the wordmark star, and the line work of every engraved plate. Stepped down only by opacity, on background line work: reference rings at 0.42, the band divider and horizon scale at 0.6.
- **Printed Ground** (`ground`): the measured mean of the sky texture, a shade off pure black. Used only for the washes that hold stars back under lettering, so that they vanish into the printed ground instead of showing a lighter or darker field. It is the ground as printed, not another colour; nothing else is set in it.

The sample card keeps its own print ink, a deep blue, on the two dark edges of the light that crosses its face. It belongs to the card, not to the plate, and is not a token.

### Named Rules
**The One Family Per Role Rule.** Colour says what a thing is for. Black is the stage and chalk is every letter and line. Kenobi blue is the instrument, with Sith red for its crop marks. Jedi blue is what the visitor operates or where the visitor is: the button, focus, selection, the reading mark, the knobs' invitation. The verdict ladder is what the measurement found. No family does another's job, and none of them is ever used for a heading, a rule, body text or an ornament.

**The Verdict Rule.** Verdict colours appear only on the figure's readouts. Each ratio's colour is computed from the digits beside it, and the grades line takes the colour of the worse of the two ratios, so the colour can never disagree with the numbers. Crawl gold appears only at 50/50; on the grades line, only when both ratios read 50/50. The digits remain the signal; colour never stands alone.

**The App's Anchors Rule.** No colour is mixed for the site. Every hue is one of the app's canon anchors; lime, which has no anchor, is the app's own verdict step between Luke green and Temple yellow. Hierarchy within chalk is made with size, weight of line and opacity on background line work; text is always full-strength chalk.

## Typography

**Display Font:** Poltawski Nowy (with Georgia, Times New Roman, serif)
**Body Font:** Poltawski Nowy italic (same stack)
**Label/Mono Font:** none distinct; labels and scale figures are Poltawski Nowy upright

**Character:** An atlas serif with a calligraphic italic. Self-hosted as two variable files (upright and italic, weight 400 to 700, Latin subset), both preloaded. The italic does the talking; the upright names things.

Sizes below are comp units, equal to CSS pixels when the sheet is 1536 wide and scaling with the sheet. Tablet values are on the 640-unit artboard, where one unit is 0.88 to 1.65px, so most carry a pixel floor. Portrait values are on the 390-unit artboard.

### Hierarchy
- **Display** (upright 400, 84u, line 86u; tablet max(40px, 38.5u), line 1.04; portrait 46u, line 1.04): the app name, "Grade Expectations". One per sheet. On the homepage it is an h2, because the wordmark is the page's h1.
- **Headline** (italic 400, 68u, line 80u; tablet 32u, line 1.15; portrait 40u, line 1.15): band headings, "About" and "Contact".
- **Title** (italic 400, 45u, line 1.1, tracking -0.015em; tablet 22u; portrait 28u): the wordmark, which is the homepage's h1.
- **Body** (italic 400, 29u, line 36.7u, tracking -0.015em; tablet max(19px, 14u) and portrait max(16px, 17u), both line 1.45, tracking -0.005em): the description and band text. Band text is set a touch tighter at 28.5u over 34u. Measure is 660 to 700u on the landscape plate; on the tablet plate band text is held to 21em, and description and band text wrap with `text-wrap: pretty`. The status line is the same voice one step up (33u over 40u; tablet max(20px, 15.5u) and portrait max(17px, 19u), both line 1.4).
- **Label** (upright 400, 29u, line 1.2; tablet max(19px, 15u); portrait max(16px, 18u)): navigation, which reads "Apps", "About", "Contact". The primary button is the same upright voice at 34u (tablet max(20px, 16u); portrait 20u).
- **Byline** (upright 400, 22u, line 28u, tracking 0; tablet max(16px, 11u) and portrait max(16px, 14u), both line 1.45): "An iOS app by Made of Stardust", one line directly below the app title, stating that the studio makes the app. It is a credit, so it takes the upright voice a step below the description's size and sits closer to the title than to the description (landscape: 18u above the description; other plates: 6u under the title, 12u above the description). It always follows the title; it is never a label set above the heading, and never set in the description's italic.
- **Readout** (italic 500, 30u over 40u for T/B, 27u over 31u for L/R): measurement values, each in its verdict colour. The only use of a weight above 400: 500 at rest, 700 while the readout's guide is held or focused. The grades line is the same role at 22u over 27u in the landscape plate's gutter and at the caption's 27u over 36u (figure units) on the other plates; its "Centering" label is italic 400 chalk with no glow.
- **Scale** (upright 400, 19u, line 1): degree labels on the declination axis; 17 units on the horizon arc. The colophon is upright at max(14px, 20u), line 1.3 (tablet max(14px, 11u), wrapped in balanced lines; portrait max(14px, 14u)).
- **Reference** (upright 400, max(17px, 22u), line 1.5; portrait max(16px, 17u)): policy prose and its lead paragraph. Measure is 65 to 75 characters a line on the landscape plate: 700u wide, held at 31.8em once the size reaches its 17px floor, and stopped 40u short of the sheet's right edge. On the tablet plate it is max(17px, 14u), held to 32em. On portrait it fills the column.
- **Policy page roles.** Title: upright 400, 72u, line 1.1 (tablet 36u; portrait 42u). Date line: italic, max(17px, 28.5u), line 1.3, tracking -0.015em (tablet max(16px, 14u) and portrait max(16px, 17u), both tracking -0.005em with the date on its own line). Margin label: italic 400, 40u, line 1.15, at most 296u wide with balanced wrapping, so a long label sets on two even lines inside the 318u column (tablet 24u and portrait 30u, no maximum width). Reference prose, the lead and list items wrap with `text-wrap: pretty`.

### Named Rules
**The Two Voices Rule.** Upright is for names, credits and things you operate: the app name and its byline, navigation, the button, scale figures, the colophon. Italic is for everything the plate says: the wordmark, descriptions, status, captions, readouts and band headings. Do not mix the two inside one role. **Policy page extension:** long reference prose is set upright, because the calligraphic italic reads poorly at length; it is the one running text that is not italic. Its margin labels and date line stay italic, and its title is upright, as a name.

**The One Face Rule.** There is no second typeface, no sans, no mono. Figures and symbols (°, −, /) are set in the same serif.

## Layout

**The comp unit.** The page is a size container; the sheet inside it defines `--u` as `min(100cqw, 2048px) / 1536`. Every landscape dimension, position, font size, border and radius is `calc(N * var(--u))`, with elements absolutely placed at comp coordinates. The sheet is capped at 2048px and centred; past that width the ground texture continues on the page behind it and the sheet's right edge fades out through a mask so bleeding plates do not end on a hard line.

**Landscape plate (from 1060px), in comp units:**
- Declination axis: a 96-wide gutter on the left with a 1-unit spine at x 76, major ticks every 71.8 (one per 15°, +90° to −90°), minor ticks at thirds, labels right-aligned to the left of the spine, and 18-unit rings on the spine where a horizontal rule meets it.
- Masthead: 70 high, closed by a 2-unit chalk rule from the spine to the right edge. Star mark and wordmark left, three navigation links right.
- Chart: 856 high. Measurement figure (415 by 560) in the left third at x 205; text column from x 738 to 756 on the right; engraved plates bleed off the right edge. Dotted reference rings and radials are centred on the figure's crosshair. A curved horizon scale with ticks and azimuth labels closes the section.
- Bands: 168 high each, opened by a 2-unit rule from the spine. Heading at x 146, a 2 by 96 vertical divider at x 422, text at x 464.
- Colophon: 96 high, same opening rule, one line at x 146.

**Portrait plate (560px and below).** The unit becomes `min(100cqw, 520px) / 390` and the content is a centred column at most 520px wide with a 32-unit inset (right inset never below 20px). The axis shrinks to a 24-unit gutter with ticks only, spine at 12, labels hidden; rules start at the spine and each carries a 14-unit ring on it. Order is figure, title, byline, description, status, button, horizon, then bands with heading stacked over text and no divider. The figure keeps its internal coordinates and is scaled as a unit at 0.62 of the sheet unit. The masthead is two lines: the wordmark, then the links.

**Tablet plate (561 to 1059px).** The portrait pattern re-set on a wider artboard, so that nothing is a magnified phone. The unit is `100cqw / 640` (0.88 to 1.65px), with a 32-unit left inset, a 28-unit right inset and no column cap. The axis, rules and 14-unit rings are the portrait plate's. The masthead is one line: wordmark (22u, with a 22 by 20u star) at the left, links at the right with 24u gaps. The homepage sheet is at least one window tall with the colophon at its foot, because a tablet window is taller than the page.
- **561 to 640px, one column.** Portrait order. The figure is scaled to 0.7 of the sheet unit, and the app title, at max(40px, 38.5u), is meant to set on one line. The constellations and the galaxy sit in the open sky to the right of the figure.
- **641 to 1059px, two columns.** The hero is a grid. The figure, at 0.55 of the sheet unit, takes the left column for the hero's full height; the title, byline, description, status and button stack in the right column, which starts 20u past the figure's L/R readout. The chart is padded 44u at the top to make room for the two constellations, and the title is dropped by the card's offset in the figure less 0.155em, so that its cap line sits on the card's top edge. The horizon spans both columns beneath. The galaxy sits to the right of the button and the clouds move down into About's open right side.
- **Bands, both widths.** Heading | text on one baseline, as on the landscape plate: a 140u heading column (heading 32u), then text held to 21em, leaving the right of the band open. No divider.
- **Reference pages.** Label above prose, as on the portrait plate, with the prose and lead held to 32em.

**Policy / reference page (privacy.html, support.html, 404.html).** The same sheet, masthead and colophon, with the band pattern stretched to prose. Landscape, in comp units: a head padded 160 above and 88 below holds the title and date line at x 146 and the lead paragraph at x 464 (the support page's line names the app with no date, and its lead carries the email link), with the first constellation plate at its homepage position. Sections are auto-height, opened by the same 2-unit rule from the spine, padded 40 above and 64 below: an italic margin label at x 146 in a 318-wide column, prose at x 464, no divider (a fixed 96-unit divider cannot follow variable heights). The axis shows spine and ticks only, with no degree labels, because the declination scale is laid out for the homepage's sheet height; each section and the colophon draws its own 18-unit ring where its rule meets the spine. At 1059px and below: the inset column, label stacked over prose with a 10-unit gap, sections padded 26 above and 40 below, head padded 40, the date on its own line, and the shared 14-unit rings. On the portrait plate the constellation is hidden. On the tablet plate the prose and lead are held to 32em (about 70 characters a line at the 17px floor), the title is 36u and the labels 24u, and the constellation returns at the top right of the head (88 by 43u, 8u from the edge and 16u down). A reference sheet is at least one window tall, with the colophon at its foot, so a short sheet still fills the window. The 404 page is a head only (title, one italic line, a lead with links back) and uses root-absolute URLs, because it is served at any path.

**Floors.** Portrait text never drops below 16px (colophon 14px). On the tablet plate body text and navigation hold 19px, the status line and button label 20px, the app title 40px and reference prose 17px (colophon 14px). The tablet floors are what make browser zoom work: the landscape plate is a fixed composition whose type scales with the window, so zooming it changes nothing; it is therefore used only from 1060px, the width at which its body text reaches 20px, and a zoomed desktop window lands on the tablet plate, where a pixel floor grows with the zoom. Reference prose never drops below 17px on the landscape plate. Navigation links are at least 44px tall and the button at least 48px; on coarse pointers the tablet wordmark is 44px tall. Guide hit areas are 24px wide, 44px on coarse pointers, independent of the unit.

**Print.** One print block re-sets every page for paper. The page margins are 16mm by 18mm, which puts both Letter and A4 in the tablet plate's two-column tier (about 680 and 658px wide). The roles hold and the values turn over: the stage prints white and chalk prints near-black (#111), the guide blue is darkened for paper (#1a6fd0), and control takes the text colour, so the button prints as a dark outline with a dark label. Readouts print in the text colour, not in their verdict colour; the digits carry the verdict. The corner marks keep their red. Colours are printed exactly (`print-color-adjust: exact`), because rules and guides are painted as backgrounds and would vanish with background graphics off. What prints: the wordmark and the masthead rule, the sample card with its guides, crosshair, marks, readouts and caption, the hero lettering, status ring and button, the horizon arc, every section rule, the bands, and the full colophon. What does not: the ground texture and its washes, the sky, the axis and spine with every ring on it, the reading mark, the chart rings, the engraved plates, the card glint, the ripples and knob rings, the navigation, and every animation, transition and glow. The figure prints flat and every reveal prints at rest. Reference prose prints at 11.5pt, a section is never split across pages, a heading stays with its section, and a link to another site prints its address after it in brackets.

**Rhythm.** Sections are separated by full-width rules meeting the spine, not by whitespace alone. Anchored sections keep a 16-unit scroll margin. Horizontal overflow is clipped at the page so plates can bleed.

### Named Rules
**The Plate Scales Rule.** On the landscape plate nothing reflows; it enlarges. New landscape elements are placed in comp units against the 1536 artboard, not with rem, percentages or a column grid.

**The Rule Meets Spine Rule.** Every horizontal section rule starts at the axis spine and runs to the right edge. A ring marks the junction.

## Elevation & Depth

Flat. There is no elevation: no raised surfaces, no panels, and no shadow cast for depth. The sheet is one printed layer: depth is suggested only by the engraved rasters (clouds, galaxy, planet limb, constellations) and by background line work stepped down in opacity. Axis rings are filled with the stage colour so they appear to sit on the spine. The only other layering device is the ground itself, thickened under portrait and tablet lettering and policy prose (see the rule below). Motion adds a little depth without breaking the flatness: under a fine pointer the plates shift a few units at different depths and the figure turns in perspective. Nothing casts a shadow when it does.

**The saber glow.** Shadow paint is used for light only. Taken from the app's `SaberGlow` blade, it is a two-layer bloom in the element's own colour with no offset and no spread: a tight core (6u blur at 55%) and a soft halo (16u blur at 25%). It sits on the guides and their knobs, on the two readouts as a text shadow, so each glows in its verdict colour, and on the button while it is hovered, focused or pressed. It is static paint; nothing transitions it. Lettering, rules, the chart, the crosshair, the corner marks and the reading mark stay flat.

The other `box-shadow` in the build is the keyboard focus ring on a guide's knob (a 2px ink gap then a 2px control ring). It is a focus indicator, not elevation.

**The ground.** The texture is one 640px square tile carrying both the star field and a soft print mottle, shown at 512u on the landscape plate (three tiles across the 1536 artboard), 320u on the tablet plate (two across) and 390u on the portrait plate (one tile per sheet width). The mottle is what makes the black read as printed ink instead of a flat fill. The tile is a neutral black-and-white cut of the original blue tile, which stays in the repository as its source. Past the 2048px cap the same tile continues on the page behind the sheet, centred so the seams line up.

**Engraved plates.** Clouds, galaxy and planet limb are greyed (`grayscale(1)`), so they print neutral on black. Clouds and planet limb render through a luminance mask of their own image applied twice, so the mid-tone fill drops out and only bright line work prints onto the ground. The galaxy has its own treatment: its luminance mask is added to a flat floor of about one third, so the faint outer arms keep their footprint, and the image is toned down (brightness 0.85, contrast 0.85) so the core does not print as a white blob. Constellations and the sample card are placed unmasked. Decorative plates carry empty alt text; the sample card carries a description and a visible "Sample card" caption.

### Named Rules
**The Held-Back Stars Rule.** On the portrait and tablet plates (1059px and below), where text flows over the texture, stars are held back under lettering the way a printed chart clears its ground under a label. A feathered wash of the printed ground sits behind the app name, description, status line, band text and colophon line (`ground` at 0.72, blurred 14px, bleeding 4px above and below and 12px to the sides). It is the ground thickening, never a visible panel: no edge, no tint, no lighter or darker shade than the printed ground itself. The portrait and tablet sheets and every reference sheet are each one isolated layer, so each wash sits above the texture and below all lettering, rules, ticks and rings, and never dims the heading above it. The landscape homepage carries no wash. **Policy page extension:** reference prose flows over the texture at every width, so its lead and section text are washed at every width with their own recipe: `ground` at 0.66, blurred 18px, bleeding 8px above and below and 20px to the sides. At 1059px and below the same wash also sits behind the title, date line and margin labels, with the side bleed at 12px.

## Shapes

Line, circle and one rounded rectangle.

- **Rules and ticks:** 1-unit hairlines for the axis spine and ticks, 2-unit rules for section boundaries and band dividers. Square ends.
- **Circles:** every plotted mark is a true circle (50%): axis rings (18u, 2u stroke), the open status ring (29u, 2.5u stroke), guide knobs (7u, 11u when active), the crosshair's centre ring, the open list marker in policy prose (0.34em, 0.065em stroke).
- **The button:** the only rounded rectangle, 12u radius with a 3u outline (tablet and portrait 10u and 2.5u).
- **Dashes and dots:** the crosshair is dashed 10 on 6; reference rings and radials are round-capped dots, 1.5 on 5. Crop marks on the card's cut corners are short solid strokes. Arrowheads are small solid triangles.
- **The star mark:** a sixteen-point polygon with four long rays and four short ones, chalk-filled, 50 by 46. It is the wordmark's mark and the favicon (on an ink tile).
- **Sky stars and meteors:** the moving sky uses two more chalk shapes. A four-point star cut from a square by a clip (10 to 20u across), and a streak max(1.5px, 2u) thick that fades from nothing at its tail to full chalk at its head.

## Components

### Buttons
Outlined, quiet, and the only button; it wears the control colour.
- **Shape:** rounded rectangle (12u radius), 3u control outline, no fill.
- **Primary:** 318 by 67u, upright label at 34u in control blue, centred. Tablet: content width with 22u side padding, minimum height max(48px, 46u), label max(20px, 16u). Portrait: content width with 26u side padding, minimum height max(48px, 50u), label 20u.
- **Hover / Active:** the control-blue fill is ruled in from the left edge by a clip (0.22s, `cubic-bezier(.16, 1, .3, 1)`) and withdrawn in 0.15s ease-out. An ink copy of the label is clipped at the same edge, so the label turns ink exactly where the fill has reached. **Focus:** 2px control outline offset 4px, with no fill. Hovered, focused or pressed, the button carries the saber glow. **Press:** the button scales to 0.97 over 0.1s ease-out. In the homepage entrance it is the last of the lettering to fade in (0.5s, from 0.41s). Under reduced motion the fill and the ink label arrive at once and the press scale is removed.
- There is one button on the sheet. No secondary or ghost variant exists.

### Navigation
- Three upright text links, "Apps", "About" and "Contact" (29u), at the top right; wordmark with star mark at the top left, linking to the top of the sheet. Chalk, no underline at rest. On the homepage the wordmark is the page's h1; on a reference page the page title is.
- **Hover and keyboard focus:** a chalk rule is ruled in from the left under the wordmark and under each link: 2u high, 6u under the baseline, revealed by a clip over 0.2s (`cubic-bezier(.16, 1, .3, 1)`) and withdrawn over 0.12s ease-out. Its position and height snap to whole pixels, never under 1px, so it does not gain a row as it settles. The wordmark's star also turns an eighth (45°) over 0.5s on the same curve and returns in 0.25s. The masthead and its rule take no part in the entrance or in any ambient or scroll-linked motion: the masthead is the anchor that holds still across pages. **Focus:** the shared control outline. Under reduced motion the rule appears without sliding and the star does not turn.
- Portrait: wordmark line, then links in a row with 28u gaps and 44px minimum height. Tablet: one line, wordmark at the left and links at the right with 24u gaps.
- On the homepage the links are in-page anchors and scrolling is smooth unless reduced motion is requested; on reference pages they lead back to the homepage's sections.

### Links in text
- The email address and links inside policy prose are underlined at rest (1.5u, offset 5u) and thicken to 3u on hover, eased over 0.15s ease-out. They may break anywhere at 1059px and below.
- The colophon carries two links, "Support" and "Privacy", on every page, with the same underline. The link to the current page is marked as such and loses the underline. On coarse pointers each is padded 14px above and below for a 44px hit area without moving the line, and 4px to the sides (cancelled by a negative margin), less than half the gap between them, so the two hit areas do not overlap.

### Status mark
- An open chalk ring to the left of an italic status line means "coming soon". It is a plotted mark, not a badge: no fill, no background, no pill. The build contains only the open state. The ring is 29u (tablet 18u, portrait 21u).
- **Ripple:** every 3 seconds, the first 1.4s after load, a thinner chalk ring (0.6 of the ring's stroke) leaves the mark, growing to 2.2 times its size and fading from 0.6 to nothing in the first 55% of the cycle (`cubic-bezier(.16, 1, .3, 1)`). The status line itself fades in with the entrance (0.5s, from 0.34s). No ripple under reduced motion.

### Bands
- A section as a strip of the plate: opening rule from the spine, italic heading at left, a short vertical divider, italic text to its right. No card, no background, no padding box. The tablet plate sets heading | text on one baseline without the divider; portrait stacks heading over text.
- **Reveal (homepage, scroll-linked).** As a band enters the window its opening rule is ruled out from the spine (growing from the left across the whole of the band's entry), its ring on the spine is plotted (from 0.3 scale and transparent, over the first 70% of entry; the first 60% for Contact and the colophon), its heading is ruled in from the left by a clip (the first 60%), and its text fades in (from 35% to 100%). The planet limb rises 50u into About over the same entry. Every step is linear on the band's own view timeline and is complete by the time the band is wholly in view, so a stopped scroll never leaves half a word or dim copy on screen. The colophon gets the rule (complete at 80% of its entry) and the ring only; its line is never delayed. At 1059px and below the plotted ring is the one on the band itself.
- Bands already in view at load are shown whole. There is no reveal under reduced motion, without scroll-timeline support, or on reference pages.

### Policy sections
- The band stretched to prose: opening rule from the spine with a ring on it, italic margin label at left, upright reference prose to its right, at auto height with no divider. Each section carries an id for direct links. Portrait stacks label over prose.
- **Ring plot (scroll-linked):** each section's ring on the spine is plotted (from 0.3 scale and transparent) over the first 160px of the section's entry; the colophon's over the first 60% of its entry. The text never waits. Sections in view at load are whole, and there is no plotting under reduced motion or without scroll-timeline support.
- **Lists:** no bullets; each item is indented 1.5em behind a small open chalk ring, a plotted mark like the status ring.

### Declination axis and horizon scale
- The axis runs the full height of the sheet as background gradients (spine, major and minor ticks) with positioned degree labels and rings. The horizon is an inline SVG arc with ticks and azimuth labels. Both are hidden from assistive technology. On the portrait and tablet plates both lose their labels and keep their ticks. On the policy page the axis carries no labels at any width. On load the horizon arc is drawn left to right (0.9s, `cubic-bezier(.16, 1, .3, 1)`) and its ticks rise off it over the last 0.5s; under reduced motion it is simply there. The rings where the About, Contact and colophon rules meet the spine are plotted as those sections scroll in (see Bands).

### Reading mark
- A control-blue tick with an arrowhead, crossing the spine and pointing into the sheet, that travels down the axis with the scroll position on every page: just under the masthead rule at the top of the page, 20u above the foot at the end. Landscape: 30u long (a 19u line of guide weight, 2.5u, then a 10u-high arrowhead), starting 14u left of the spine. Portrait and tablet: 19u long, 2u line, 7u arrowhead.
- It is a measurement of the visitor's own position, so it stays under reduced motion. It is scroll-linked only: it rests at the top when the page does not scroll and is absent without scroll-timeline support.

### Page cross-fade
- Moving between pages cross-fades the whole sheet in 0.22s. Nothing is named: the masthead is identical on every page, so at the top it holds still through the fade, and a named masthead or spine would jump when the old page was scrolled. Kept under reduced motion. The homepage's reading waits for the fade to finish, and a back-forward restore keeps the settled page: nothing replays.

### Chart rings and plates
- **Chart rings.** The dotted rings and radials turn about the card's centre once every 150s (linear, from the first frame) inside their fixed clip box. In the homepage entrance each ring spreads from 0.6 scale and transparent (0.8s, `cubic-bezier(.16, 1, .3, 1)`, 90ms apart, innermost first and the radials last), while the group arrives near full chalk (0.95, held for the first 40% of 2.6s) and settles to its rest opacity of 0.42 (`cubic-bezier(.45, 0, .2, 1)`).
- **Plates at dusk (homepage entrance).** Each engraved plate fades in from 0.98 scale over 0.8s on the same curve: the first constellation at 0.3s, the galaxy at 0.55s, the clouds at 0.8s, the second constellation at 1.05s.
- **Cloud drift.** The clouds drift 20u to either side, 30s each way, ease-in-out, starting mid-swing.
- **Pointer depth (fine hover pointers, every page, any width).** Each layer shifts against the pointer by its depth, measured from the centre of the window, eased over 0.6s (`cubic-bezier(.16, 1, .3, 1)`) and returning when the pointer leaves the window: chart rings 3u, sky stars 5u, constellations 14u, clouds 22u, galaxy 30u. From 641 to 1059px the constellations shift 7u and the galaxy 20u, which is what their clearance from the masthead rule and the lettering allows with the pointer in a window corner. At 640px and below the clouds stay put, and at 560px and below the galaxy too, because there they sit against the copy. The planet limb never shifts: it sits flush on the band rule and the sheet edge, and any shift would show its cut edges. The position is written at most every 100ms, on the moving layers only.
- **Scroll lag (homepage, any input).** As the hero scrolls away the far plates fall behind it, linear across the hero's exit. Landscape: first constellation 36u, second 48u, galaxy 64u. At 1059px and below: 12u, 16u and 22u, and the clouds 18u with their drift added on top.
- Reference pages carry one plate, the first constellation, which takes pointer depth and nothing else. No plate moves under reduced motion; there is no lag or rise without scroll-timeline support.

### Sky stars
- Up to 28 small four-point chalk stars, built by script on every page in a clipped layer under everything else on the sheet, hidden from assistive technology and from the pointer. Each is 10 to 20u across at full size, with a peak brightness of 0.7 to 1 of chalk, so they read apart from the printed stars of the ground.
- **Placement:** seeded from the page's path, so a page always shows the same sky for a given layout, and placed again when the sheet's width changes. Stars keep 12u clear of the axis, the masthead, every heading, paragraph, list item and caption, the figure, the horizon, the button, the status ring and the constellations, and 56u from each other (32u at 1059px and below). On a landscape reference page they stay in the head and the right margin, clear of the whole prose column.
- **Twinkle:** each star swells from 0.06 opacity and 0.4 scale to full and back, 2.5 to 7s each way, ease-in-out, on its own period and phase. The layer fades in over 1.6s on load and shifts 5u with a fine pointer.
- Under reduced motion the stars are still points at 0.6 opacity. Without script there are none.

### Meteors
- A thin chalk streak across open sky, in the same layer as the stars. It is 120 to 260u long (half that at 1059px and below), falls at 20 to 35° to either side, and travels 1.1 times its length in 0.5 to 0.9s (`cubic-bezier(.3, .6, .5, 1)`), growing from its head, brightening over the first fifth and fading out by the end.
- **When:** the first comes 2.5 to 4s after load, then one every 7 to 16s. None while the tab is hidden. On the homepage only while the chart is at least 40% in view; on a reference page only while the page head is in view. When no clear path fits, it tries again a second later.
- **Where:** it starts in the upper part of the window (8 to 45% of its height; to 55% at 1059px and below). Its whole path must stay on the sheet, above the foot of the chart (on a reference page, above the foot of the head), and 16u clear of the masthead, the figure, the hero's title and paragraphs, and the button. It therefore never passes behind band text or policy sections.
- None under reduced motion.

### Measurement figure (signature)
- A figure holding the sample card, a dashed guide-blue crosshair with a centre ring and arrowheads, red crop marks on the card's cut corners, four draggable guides on its printed border, three readouts and a caption. It is drawn at the sheet unit on the landscape plate, at 0.7 of it on the tablet plate (0.55 from 641px) and at 0.62 on the portrait plate, always as one object. Guides, readouts and marks belong to the figure, so they turn with it and registration holds.
- **What it measures:** the sample card itself. The crop marks sit on its cut edge and the four guides rest on its printed border, both taken from the image (cut edge at x 9 and 657.5, y 11 and 939.9 of 668 by 952; border keyline at x 35.67 and 630.95, y 37.37 and 913.39). A border is the gap between a guide and the cut edge on its side, and each ratio is one border over the sum of the pair: the app's two steps, outline the card, then measure the border. At rest the figure therefore shows the card's own centering, not a number chosen for the page: L/R 50/50 and T/B 50/50, from borders of 26.7 and 26.6 image pixels left and right and 26.3 and 26.5 top and bottom. The artwork was re-registered inside its border to earn that: as first drawn it measured L/R 49/51 and T/B 42/58, so the printed frame was moved down 4 pixels and the left border widened by 1, in whole pixels with nothing resampled. The plate as first drawn is kept at .impeccable/build/crops/sample-card.plate-before-recentre.png. If the card image is replaced, measure it again and update EDGE in site.js, the rest values in site.css, the crop marks' path and the no-script readouts in index.html.
- **Entrance (homepage, once per load):** the card develops from 0.96 scale and near transparency over 0.5s (`cubic-bezier(.16, 1, .3, 1)`). It starts at 0.01 opacity, not 0, so that it counts as painted from the first frame.
- **Guides:** 2.5u guide-blue lines with a 7u knob where each crosses the crosshair, both carrying the saber glow. On hover, focus or drag the line thickens to 4u and the knob to 11u over 0.12s ease-out. Cursor shows the axis of travel. The thickening is instant under reduced motion.
- **Knob invitation:** until the visitor first presses or focuses any guide, a control-blue ring (7u, stroke max(1.5px, 2u)) ripples off one knob at a time, in the order left, top, right, bottom. Each grows to 2.8 times the knob and fades over about 1.2s, 0.8s after the one before, in a 4.4s round (`cubic-bezier(.25, .6, .4, 1)`) that begins 2s after load. The ring of a hovered guide holds still. It needs the script and does not run under reduced motion.
- **Behaviour:** each guide is a slider with a label, value range and value text. Pointer drag with capture, arrow keys step half a unit, about one point of the ratio (2.5 units with Shift), Home and End glide to the limits and double-click glides all four back to rest (260ms, exponential ease-out; a jump under reduced motion). Guides are clamped between the card's cut edge and a line well inside the artwork, so a border is never zero or negative. Touch scrolling stays available on the axis the guide does not travel. A press flattens the figure before the grab offset is measured, so the drag tracks the hand 1:1.
- **The reading (once per load):** when the figure is on screen, the card image has loaded and developed, and any page cross-fade has finished, all four guides sweep in over the card (280ms, cubic ease-in-out; the readouts pass through about L/R 55/45 and T/B 38/62, and the grades through PSA 8, BGS 8.5, CGC 8) and draw back onto the printed border (800ms, exponential ease-out, top and bottom starting 120ms later), settling on the card's own L/R 50/50 and T/B 50/50, every readout gold and all three grades on 10. The readouts are recomputed through the same ratio on every frame and all three are marked busy for assistive technology until the glide ends. When the reading settles, the light sweeps the card once (see Card glint). A guide the visitor takes leaves the sequence at once and follows the hand. It never runs if the image fails, never replays on a back-forward restore, and does not run under reduced motion.
- **Tilt (mouse or trackpad, any width):** under `(hover: hover) and (pointer: fine)` the figure turns toward the pointer over it, up to 8° on each axis in a 1400u perspective, eased over 0.5s (`cubic-bezier(.16, 1, .3, 1)`), and returns flat over the same 0.5s when the pointer leaves it. A point of chalk light follows the pointer across the card's face.
- **Tip (touch and every other input, any width):** no tilt. The figure is flat at rest and tips back by up to 6° in the same perspective as it scrolls up and out of the window, linear on its own view timeline across its exit. Absent without scroll-timeline support.
- **Flat for measuring:** hovering or focusing a guide settles a tilted figure flat in 0.12s ease-out, and a drag is flat at once, with no transition. On the tip path a focused or dragged guide drops the tip at once. The figure is never turned while a guide is in use.
- **Readouts:** "T/B 50/50" centred above the figure and "L/R 50/50" stacked to its right, italic 500, each in its verdict colour with the saber glow, recomputed on every move as rounded percentages of the two border widths. The colour is set with the digits on every write, from the worse side of the ratio shown: gold at 50/50, then green, lime, yellow and orange from 45, 40, 35 and 30, and red below. At rest both are gold, and the page without script shows the same. While a guide is dragged or keyboard-focused, the readout it drives takes weight 700 (0.12s ease-out, kept under reduced motion). The face has no tabular figures, so the T/B value sits in a fixed box the width of "50/50" (2.77em, start-aligned) and the "T/B" label holds still while the digits change; the L/R value is on its own centred line.
- **Grades:** a third readout names what the measurement means: "Centering" then "PSA 10", "BGS 10", "CGC 10" at rest, the centering grade each company's standard allows for the worse of the two ratios as displayed. The ladders are the app's own front-of-card ones (PSA 10, 9, 8, 7, 6 from 45, 40, 35, 30, 20; BGS 10, 9.5, 9, 8.5 from 50, 45, 40, 35; CGC 10, 9, 8, 7 from 45, 40, 35, 30; below the last step it reads "<6", "<8.5", "<7"); CGC's Pristine 10, which needs 50/50, is shown as plain "CGC 10". The word "Centering" always leads it, inside the same live region, because the figure measures centering and does not predict a grade. On the landscape plate it is a centred stack in the 110u gutter under L/R; on the other plates it is one line under the caption, "Centering: PSA 10 · BGS 10 · CGC 10", and the figure's bottom margin makes room for it. The values take the verdict colour of the worse ratio with the saber glow; the label stays chalk. It is rewritten only when the worse ratio changes, never takes pointer events, and the page without script shows the at-rest line in gold.
- **Caption:** "Sample card", italic chalk, centred beneath. The hint ": drag the guides" is in the markup with its space reserved, hidden until the script has made the guides interactive, so nothing shifts when it appears; without script the figure is a correct static diagram.
- Under reduced motion there is no entrance, reading, invitation, tilt, tip or light, and the guides start at rest.

### Card glint
- Light on the card's face, on layers masked to the card's own alpha so that it follows the rounded corners. It is light, not a fill: chalk fading to transparent, screened over the card. No surface on the plate is filled with a gradient.
- **The band:** a narrow chalk band at 105°, 95% chalk at its centre and gone 6% of the face to either side, edged 7% to either side by the card's own ink at 30% so that it also reads on the pale paper. It rests off the face and crosses it only in a timed sweep of 700ms (`cubic-bezier(.45, 0, .2, 1)`): once when the reading settles, for every input; and, for inputs without a fine hover pointer, again each time the figure comes back to at least 40% in view. Never while a guide is dragged. It is never linked to scroll, so no scroll position can park it on the card.
- **The pointer light:** under a fine hover pointer a soft chalk spot (95% at its centre, 45% at 9% of the face, gone by 24%) follows the pointer while the figure tilts. It fades in over 0.5s and out in 0.15s when a guide is hovered, focused or dragged. Chalk only: a ring of card ink read as a grey smudge on the card's pale text box.
- Neither runs under reduced motion or without script.

## Do's and Don'ts

### Do:
- **Do** place landscape elements in comp units (`calc(N * var(--u))`) against the 1536 artboard, tablet elements against the 640 artboard and portrait elements against the 390 artboard.
- **Do** keep the ground black edge to edge, with the star-and-mottle texture tiled at 512u (320u on tablet, 390u on portrait).
- **Do** set everything in Poltawski Nowy: upright for names and controls, italic for the plate's voice, upright again for long reference prose on a policy page.
- **Do** keep each colour family to its role: guide blue and mark red on the instrument; control blue on the button, focus, selection and the reading mark; verdict colours on the readouts.
- **Do** keep the saber glow to the guides, their knobs, the readouts and the lit button, static and in the element's own colour.
- **Do** start every section rule at the axis spine and mark the junction with a ring.
- **Do** carry state with a plotted mark beside plain text.
- **Do** keep portrait text at 16px or above and touch targets at 44px or above; on the tablet plate hold body text and navigation at 19px, the status line and button label at 20px, the app title at 40px and reference prose at 17px.
- **Do** hold stars back under portrait and tablet text, and under policy prose at every width, with the feathered wash of the printed ground, kept edgeless so it never reads as a box.
- **Do** label authored demonstration imagery as a sample in visible text.
- **Do** keep one authored entrance, on the homepage only, once per load. Its steps are 0.5 to 0.8s on `cubic-bezier(.16, 1, .3, 1)`, staggered 70 to 90ms within a group, with the lettering in by about 0.9s; the reading and one glint sweep close it. Every entrance animation fills backwards only, so the page is whole without it.
- **Do** keep ambient motion faint, slow and chalk: rings at 150s a turn, stars at 2.5 to 7s a swell, clouds at 30s each way, the status ripple every 3s, a meteor every 7 to 16s. The one coloured loop is the control-blue knob invitation, and it ends at the first press or focus.
- **Do** choose tilt or tip by input, never by width: `(hover: hover) and (pointer: fine)` tilts the figure and gives it the pointer light; every other input tips it on scroll and gets the timed glint sweeps.
- **Do** keep the figure flat whenever a guide is hovered, focused or dragged: 0.12s to settle for hover and focus, at once for a drag, so measuring tracks the hand 1:1.
- **Do** finish a band's reveal inside its entry, so the band is complete by the time it is fully in view, and show whole anything already in view at load.
- **Do** keep feedback short: 0.1 to 0.25s (0.5s for the star's turn), ease-out or `cubic-bezier(.16, 1, .3, 1)`; guide glides are 260ms, pointer depth eases over 0.6s and the tilt over 0.5s.
- **Do** move only transform, translate, scale, opacity and clip-path, plus the registered custom properties behind the button wipe, the glint and the reading mark. No libraries, no canvas; write pointer depth at most every 100ms, on the moving layers only.
- **Do** gate every entrance, loop, meteor, depth shift, tilt, tip, glint, ripple and scroll-linked reveal on `prefers-reduced-motion: no-preference`, in the stylesheet and in both scripts. Under reduced motion keep colour, weight and thickness feedback, the reading mark and the page cross-fade, show the stars as still points at 0.6 opacity, and keep every band whole at every scroll position.
- **Do** make every new piece print: a new decoration is hidden in the print block, a new reveal or tilt prints at rest, and anything painted as a background relies on the exact colour adjustment already set.

### Don't:
- **Don't** introduce a colour from outside the app's palette, a tint of the ground, or a gradient fill.
- **Don't** put content in cards, panels or filled surfaces; the plate has no boxes other than the one outlined button.
- **Don't** use shadows or blur for depth. The saber glow is light on the instrument and the lit button, never lift, and the only blur filter in the build feathers the ground wash under portrait text and policy prose; it lifts nothing.
- **Don't** add a second typeface.
- **Don't** use an instrument, control or verdict colour for headings, rules, body text or ornament; those are chalk.
- **Don't** show a verdict colour without its digits, and don't use crawl gold for anything but a 50/50 readout.
- **Don't** add a second focal moment, or an ambient loop that is brighter, faster or more coloured than the stars. Ambient motion never moves the layout and never runs under reduced motion.
- **Don't** let a meteor cross running text, the masthead, the figure or the button, or fly below the chart (below the head on a reference page), and don't let a sky star sit on a word, the instrument or a constellation.
- **Don't** loop, drift or shift lettering. Text moves only twice, both on the homepage: in the entrance and in a band's reveal. It never takes pointer depth, and nothing may leave it part-shown at rest.
- **Don't** link the card's light to scroll, or let anything scroll-linked park a highlight on the card. The band rests off the face and moves only in its timed 700ms sweep, never while a guide is held.
- **Don't** shift a plate that sits flush on a rule, the sheet edge or the copy: the planet limb never takes pointer depth, the clouds take none at 640px and below, and the galaxy none at 560px and below.
- **Don't** animate the masthead or its rule, and don't put load choreography on reference pages or delay their text: they get the ambient sky, pointer depth on their plate, the plotted section rings, the reading mark, the page cross-fade and link feedback only.
- **Don't** reflow the landscape plate into columns at intermediate widths; it scales down to 1060px. Below that the plate is re-set on the 640-unit tablet artboard, and at 560px and below on the 390-unit portrait one. Don't magnify the phone layout to fill a tablet.
- **Don't** print the night: no black ground, texture, sky, plates, glow or verdict colour on paper, and no content that exists only in a hidden layer.
