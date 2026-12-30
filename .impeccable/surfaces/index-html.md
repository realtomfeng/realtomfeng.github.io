---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# Homepage (index.html)

Mode: Persuade. Scope: the whole single-page site of Made of Stardust.

- Audience: Pokémon/TCG collectors deciding whether a raw card is worth the grading fee; secondarily anyone checking who makes the app.
- Job: understand what Grade Expectations does, see it is coming soon, see who makes it.
- Action: "Email the studio" (mailto). There is no store link yet.
- Proof: the measurement shown on a sample card (authored demonstration, captioned "Sample card"). No ratings, counts, pricing, dates or grade guarantees.
- Sections: hero/Apps (nav "Apps"; the wordmark is the page h1; the app title, now h2, carries the byline "An iOS app by Made of Stardust" directly below it), About (Tom Feng, iOS developer, New York City, founder), Contact (email), footer "© 2026 Made of Stardust LLC · Not affiliated with PSA, BGS or CGC".
- Approved comp: `.impeccable/mocks/decision/assigned.png` (chosen in the comp round over `.impeccable/mocks/comp-2-planisphere.png` and `.impeccable/mocks/comp-3-plate-detail.png`).
- Not to be literalized from the comp: the About sentence in the image is placeholder; the sample card's name and text are demonstration content.
- Memorable moment: dragging the blue guides on the card and watching the ratios change.
- Unresolved: real app icon and screenshots (owner to supply in `assets/img/`); privacy and support pages.

## Direction contract

THESIS: The studio's site is one printed star-chart plate on which a trading card is measured like a plotted star; the measurement is demonstrated, not described. It refuses the white app-studio page with a phone mockup and a row of feature cards.

OWN-WORLD: Black printed ground carrying engraved night-sky material (stars, constellation lines, cloud, galaxy and planet-limb engravings, printed neutral). Chalk-white italic atlas serif for all type. Fine white coordinate ticks, degree labels and hairline rules. Colour by role, from the iOS app's palette: Kenobi blue for the measurement guides and crosshair, Sith red for the card's corner marks, Jedi blue for the outlined primary button, focus and the reading mark, and on each readout the colour of its verdict (crawl gold only at 50/50). Plotted marks carry state: open circle for coming soon, filled star for released.

STORY: The visitor sees a card being measured, reads that the app reports left/right and top/bottom centering against PSA, BGS and CGC standards, learns it is coming soon from a one-person New York studio, and emails the studio.

FIRST VIEWPORT: A header rule with a star mark and the wordmark "Made of Stardust" at top left, and "Apps", "About", "Contact" at top right; the wordmark is the page h1. A declination axis (+90° to −90°) runs down the left edge. Left third: the sample card under blue dashed crosshair guides, "T/B 50/50" above it, "L/R 50/50" to its right, caption "Sample card". Right: "Grade Expectations" (h2) at display size, the byline "An iOS app by Made of Stardust" beneath it, the description, an open-circle "Coming soon to the App Store", and the blue-outlined "Email the studio" button. A curved horizon scale closes the viewport and About begins beneath it. From 561 to 860px (tablet) the plate is re-set on a 640-unit artboard: single column to 640px, and from 641px the figure sits left with the title, byline, description, status and button stacked right, the title's cap line on the card's top edge.

FORM: Star-atlas plate, candidate 7 of 7 on the grounded list; seed:7294e77365596c64. Signature interaction: the four blue guides drag and the readouts recompute. Motion grammar (revised 2026-12-07 on the owner's request, "make this a polished website with animations and thought out design"; replaces "the chart is still until the visitor touches it"; revised again 2026-12-08 on the owner's request, "it doesnt really feel polished. the website feels static. Make it more animated, responsive."): the plate develops and the instrument takes its reading, under a living sky that answers the pointer. See Motion thesis below.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Motion thesis

- Focal moment (homepage, once per load, about 2.5s): the plate develops, then the instrument takes its reading.
  - The chart rings spread from the card's centre, ring by ring (0.8s each, 90ms apart, expo out). They arrive near full chalk and settle to their rest opacity over 2.6s.
  - The card develops from 0.96 scale (0.5s).
  - The title is ruled in left to right by a clip (0.6s, from 120ms). The byline, description, status and button then fade in 70ms apart (0.5s each, from 200ms).
  - The constellations, galaxy and clouds fade in one after another (0.8s each, from 300ms to 1.05s). The horizon is drawn arc first, ticks after.
  - Once the card has loaded, developed and is on screen, the four blue guides sweep in over the card like calipers (280ms) and draw back onto its printed border (800ms). The readouts recompute live and settle on L/R 50/50 and T/B 50/50.
  - Then a narrow chalk band of light, edged in the card's own ink so it also reads on the pale paper, sweeps the card face (700ms).
  - A guide the visitor grabs mid-sweep leaves the sequence and follows the hand.
- Ambient (nothing moves the layout):
  - The chart rings turn once every 150s.
  - Up to 28 four-point chalk stars twinkle over periods of 2.5 to 7s. Each is 10 to 20 units at peak and fades almost out in its trough. They are seeded per page and kept clear of every word and of the instrument, so they read apart from the printed stars.
  - About every 7 to 16s (the first at 2.5 to 4s) a meteor streaks across open sky. It flies only while the chart is at least 40% in view, never below the chart, and never over the card, the masthead or the hero's lettering.
  - The status ring sends out a ripple every 3s.
  - Until the visitor first takes or focuses a guide, a control-blue ring ripples off one knob at a time: left, top, right, bottom. Each ripple runs 1.2s to 2.8 times the knob, 0.8s apart, in a 4.4s round.
  - The clouds drift 20 units back and forth over 30s.
  - Nothing runs while the tab is hidden.
- Response, fine hover pointer (a mouse or trackpad), at every width:
  - The plates sit at depth and shift against the pointer, eased over 0.6s: rings 3 units, sky 5, constellations 14, clouds 22, galaxy 30.
  - On the tablet plate (641 to 860px) the constellations shift 7 and the galaxy 20, so they stay clear of the masthead rule and the lettering with the pointer in a window corner. Below 641px the clouds, and below 561px also the galaxy, stay put: they nestle against the copy at rest.
  - The planet limb stays put, because it sits flush on the band rule and the sheet edge.
  - The card figure tilts up to 8° toward the pointer, with a chalk light under it (no card-ink ring: on the pale text box it read as a grey smudge).
  - It settles flat in 120ms while a guide is hovered or focused, and at once while one is dragged, so measuring stays exact.
- Response, touch and every other input without fine hover, at every width:
  - No pointer tilt. The figure is flat at the top of the page; as it scrolls up and out it tips back up to 6°.
  - No scroll-linked glint: the band rests off the face. The light is only the timed sweep, once after the reading and again each time the figure comes back into view, never while a guide is held.
  - Holding or focusing a guide drops the tip at once, so a drag tracks the finger 1:1 at any scroll position.
- On the portrait and tablet plates, for any input, the constellations, galaxy and clouds lag 12 to 22 units behind the hero as it leaves. The lag is on `transform`, so it adds to a fine pointer's depth shift on `translate`.
- Response, everywhere: "Email the studio" fills with control blue by a left-to-right wipe (0.22s, expo out), and the label turns ink along the same edge.
- Scroll (CSS scroll timelines; absent where unsupported):
  - On landscape the constellations and galaxy lag behind the hero as it leaves.
  - On the homepage each band finishes by the time it is wholly in view, so a stopped scroll never leaves half a word or dim copy. Its rule is ruled out from the spine, its spine ring is plotted, the heading is ruled in, then the text fades in, and the planet limb rises into About.
  - Portrait plots the ring beside the band.
- Continuity and feedback unchanged: the 0.22s page cross-fade, the reading mark on the spine, the hover grammar of the wordmark, navigation and links, and the gliding reset and Home/End.
- Budget:
  - Transform, opacity, clip-path and registered custom properties; plain JS, no libraries, no canvas.
  - The button wipe (on hover) and the light band's position (the timed sweeps only) run on the main thread.
  - Pointer depth is written at most every 100ms, on the moving layers only.
  - At 4x CPU throttle:

    | Condition | Main thread per frame | Max frame |
    |---|---|---|
    | Idle | about 0.1 to 0.2ms | under 16ms in steady state |
    | Pointer over the card | about 4.3ms | under 16ms |
    | Scrolling on a phone | about 4.5ms | under 16ms |

- Reduced motion:
  - None of the following: entrance, sweep, glint, ring spread, turn or glow, meteors, twinkle, ripples, cloud drift, depth, tilt, scroll tip, or scroll-linked motion.
  - Bands are whole at every scroll position.
  - The stars stay as still points at 0.6 opacity.
  - Guides start at rest and reset without gliding.
  - The button changes state without a wipe.
  - Cross-fades and colour or weight feedback stay.
- Reference pages (privacy, support, 404):
  - They share the sky: twinkling stars in the head and margin, and pointer depth.
  - A meteor flies only while the page head is in view, never below it.
  - Each section's ring is plotted on the spine as it scrolls in.
  - No load choreography beyond that.
