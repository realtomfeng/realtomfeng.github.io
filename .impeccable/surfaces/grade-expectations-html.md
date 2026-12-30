---
version: 1
slug: "grade-expectations-html"
primary_target: "grade-expectations.html"
related_targets: []
---

# Grade Expectations (grade-expectations.html)

Superseded in part on 2026-12-29, later the same evening: another session redesigned the whole site to the look now recorded in DESIGN.md (Inter, glass cards, a nebula sky) and restyled this page. The audience, job, sections, copy, proof and media facts below still hold. The Direction contract below was rewritten the same day to describe what now ships.

Mode: Persuade. Scope: the app page for Grade Expectations. Moved here from index.html on 2026-12-29 at the owner's request ("it should be a new app page but now currently is in the home page. move all relevant information to the new page"); the measurement figure came across with it. Restyled the same day with the rest of the site (see the direction contract).

- Audience: Pokémon/TCG collectors deciding whether a raw card is worth the grading fee; secondarily anyone checking who makes the app.
- Job: understand what Grade Expectations does, see it is coming soon, see who makes it.
- Action: "Email the studio" (mailto). There is no store link yet.
- Proof: the measurement shown on a sample card (authored demonstration, captioned "Sample card"), and from 2026-12-29 the owner's three App Store preview recordings and ten iPhone App Store screenshots, real captures of the app kept in `assets/grade-expectations/` (request, owner's words: "use my new recordings and previews in the website for grade expectations"). No ratings, counts, pricing, dates or grade guarantees.
- Sections: the split hero (the app title is the page h1 and carries the byline "An iOS app by Made of Stardust" directly below it; the measuring demo sits beside it); Curved edges, Border precision and Surface Assist (each a heading, two or three sentences and one preview recording); On iPhone (the ten screenshots as one scrolling strip, with the line "Pro tools require an in-app purchase."); Privacy and support (one card with links to grade-expectations-privacy.html and support.html); footer with link columns Apps, Support, Legal and Studio over the line "© 2026 Made of Stardust LLC · Not affiliated with PSA, BGS or CGC". The header wordmark and its Apps, About and Contact links lead back to the home page.
- Comp: none for what ships. `.impeccable/mocks/decision/assigned.png` was the approved comp of the earlier star-chart design and no longer describes this page. The sample card's name and text are demonstration content.
- Memorable moment: dragging the blue guides on the card and watching the ratios and grades change.
- Media rules: each recording is shown whole and uncropped with its burned-in captions, plays only when the visitor starts it (no autoplay, no loop), and rests on the poster frame the owner's recording notes suggest. Each recording sits in a bordered 16px-radius media card with no caption panel. The ten screenshots form one scroll-snap strip, 12px apart, each with a hairline border at 12px radius. The app's own typeface appears only inside these captures; every word the site sets is in Inter.
- Unresolved: an App Store link (the app is still coming soon).

## Direction contract

Restyled 2026-12-29 by the owner's decision: the site moved from the printed star-chart plate to a Superhuman-style reference re-coloured to a deep-space violet palette, set in Inter, with CSS nebula over the starfield. Code-led, from the owner-approved plan; no comp. The star-chart design is kept at commit 58853c6. DESIGN.md records the system; this brief describes what now ships.

THESIS: The app's page shows the app working before it describes it: beside the title, a sample card sits in a glass card with live guides the visitor can drag, and the ratios and grades answer. Everything after that is the app's own recordings and screenshots on the plain dark canvas.

OWN-WORLD: Inherited from DESIGN.md. Deep Space canvas, Inter at weight 460, Starlight and Moon Dust text, Lilac Mist button and status pill, Nebula Violet links, the hero's nebula sky. The one addition is the instrument palette, which exists only inside the demo and is the iOS app's own: guide blue for the guides, knobs and crosshair, crop-mark red on the card's cut corners, and on each readout the color of its verdict (gold only at 50/50). The demo's glass is darker than other glass so red readouts stay legible over the glows.

STORY: The visitor sees a card being measured, reads that the app reports left/right and top/bottom centering against PSA, BGS and CGC standards, watches the app do it in three short recordings and a strip of iPhone screenshots, learns it is coming soon from a one-person New York studio, and emails the studio.

FIRST VIEWPORT: The sticky header (lilac star mark and "Made of Stardust" linking home; "Apps", "About", "Contact"; the small "Email the studio" button from 720px). From 900px, two columns. Left: "Grade Expectations" (h1) at display size, the byline "An iOS app by Made of Stardust" in Moon Dust, the description as a lead, the "Coming soon to the App Store" pill, and the lilac "Email the studio" button. Right: the demo's glass card, at most 560px wide, holding the sample card under the dashed crosshair and four blue guides, "T/B 50/50" above it, "L/R 50/50" and the centering grades "PSA 10", "BGS 10", "CGC 10" to its right, and the caption "Sample card: drag the guides". Under 900px the copy comes first and the demo follows at the left edge, in line with the copy; under about 405px the grades move to one line beneath the caption.

Below the first viewport: one section stack. Curved edges, Border precision and Surface Assist, each a 49px heading, a lead and its recording in a media card; On iPhone with the screenshot strip; then "Privacy and support" as one surface card held to the prose measure.

FORM: Code-led restyle on the owner's reference; no seed. The earlier roll (seed:7294e77365596c64, the star-atlas plate) and its comp are retired with the design they produced. Signature interaction: the four guides drag (pointer, touch and keyboard, with slider semantics), and the readouts and grades recompute.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Motion

Replaces the star-chart motion thesis; the plate, rings, plates, spine and band reveals it described no longer exist.

- Focal moment, once per load: the sample card fades up from scale .96 (0.5s). Once it is on screen and loaded, the four guides sweep in over the card (280ms) and draw back onto its printed border (800ms) while the readouts recompute, settling on L/R 50/50 and T/B 50/50. Then one band of light sweeps the card (700ms). A guide taken mid-sweep leaves the sequence and follows the hand.
- Ambient: the hero's live sky (stars twinkling over 2.5 to 7s, a meteor every 7 to 16s, never over the copy or the demo). Until a guide is first taken or focused, a guide-blue ring ripples off one knob at a time.
- Response, mouse or trackpad: the figure tilts up to 8° toward the pointer with a spot of light on the card. It settles flat in 120ms while a guide is hovered or focused and at once while one is dragged, so measuring tracks the hand 1:1.
- Response, touch and other inputs: no tilt. The figure tips back up to 6° as it scrolls out, and the band of light sweeps again each time the figure returns to view, never while a guide is held.
- Feedback: a guide's line and knob thicken over 0.12s; the readout it drives goes from weight 600 to 700; double-click and Home/End glide a guide in 260ms. Recordings do not move until the visitor plays them.
- Shared with every page: the header's tint and border fading in on scroll, the 0.22s page cross-fade, 0.2s link and button feedback.
- Reduced motion: no entrance, reading, glint, ripple, tilt, tip, twinkle, meteors or cross-fade. Guides start at rest. Color and weight feedback stay.
