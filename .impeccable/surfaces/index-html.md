---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# Homepage (index.html)

Superseded in part on 2026-12-29, later the same evening: another session redesigned the whole site to the look now recorded in DESIGN.md (Inter, glass cards, a nebula sky) and restyled this page. The audience, job, sections, copy, proof and media facts below still hold. The Direction contract below was rewritten the same day to describe what now ships.

Mode: Persuade. Scope: the studio's index page. Code-led; no comp of its own.

- Request (owner's words, 2026-12-29): "it should be a new app page but now currently is in the home page. move all relevant information to the new page". The measurement figure that used to open this page now sits on grade-expectations.html; that page's brief covers it.
- Audience: anyone checking who makes the apps (collectors, App Store reviewers, press, people who use Social Medium), and visitors on their way to one app's page.
- Job: see that Made of Stardust is a one-person app studio in New York City, find its two apps and reach each app's page, see who is behind them, find the email address.
- Action: follow an app's name or its "Learn more" link to its page; "Email the studio" (mailto).
- Proof: the apps themselves, each with its real icon, its approved one-sentence description and, for Grade Expectations, the "Coming soon to the App Store" status pill. No ratings, counts, pricing, dates or grade guarantees.
- Sections: hero, with the two app cards in its lower part (id `apps`, the nav's "Apps" target): Grade Expectations, then Social Medium; About (Tom Feng, iOS developer, New York City, one-person studio); Contact (email); footer with link columns Apps, Support, Legal and Studio over the line "© 2026 Made of Stardust LLC · Not affiliated with PSA, BGS or CGC".
- The hero's headline is the page h1; each app name is an h2.
- Leave room for a third app: an app is one more card in the hero's grid.
- Unresolved: none.

## Direction contract

Restyled 2026-12-29 by the owner's decision: the site moved from the printed star-chart plate to a Superhuman-style reference re-coloured to a deep-space violet palette, set in Inter, with CSS nebula over the starfield. Code-led, from the owner-approved plan; no comp. The star-chart design is kept at commit 58853c6. DESIGN.md records the system; this brief describes what now ships.

THESIS: The studio's page is a deep-space editorial front page: one centered statement over a nebula sky, with the studio's two apps floating beneath it as glass cards that lead to their own pages. It is quiet, dark and typographic; the sky carries the atmosphere and the cards carry the content.

OWN-WORLD: Inherited from DESIGN.md unchanged. Deep Space canvas, Inter at weight 460, Starlight text with Moon Dust for secondary text, Lilac Mist as the one button fill, Nebula Violet for links. The hero is the star texture under four nebula glows with the live sky (twinkling four-point stars, an occasional meteor). The app icons are the only pictures.

STORY: The visitor reads that this is a one-person app studio in New York City, sees its two apps, follows one to its own page or reads who makes them, and can email the studio.

FIRST VIEWPORT: The sticky header: lilac star mark and "Made of Stardust" at left, "Apps", "About", "Contact", and the small lilac "Email the studio" button at right (the button is dropped under 720px). Centered beneath it, "A one-person app studio in New York City" at display size (h1), the lead "Building Grade Expectations for trading card centering and Social Medium, an unofficial Instagram client for iPhone.", and the lilac "Email the studio" button. Below, two glass cards side by side from 720px (stacked below that): each has the app's icon, its name linking to its page, the approved description and a violet "Learn more" link; the Grade Expectations card also carries the "Coming soon to the App Store" pill.

Below the first viewport: About is the one full-bleed Nebula Indigo band, with the compass diagram and four-point star in lilac line at left and the heading and paragraph at right (art first under 900px). Contact is a bordered banner with soft glows: heading and sentence at left, button at right from 720px.

FORM: Code-led restyle on the owner's reference; no seed, no comp. The earlier roll (seed:7294e77365596c64, the star-atlas plate) is retired with the design it produced. Layout is normal flow in a 1200px container. Signature interaction: none of its own; the measuring demo is on the app's page. Motion: the shared set only. The live sky in the hero, the header's tint and border fading in over the first 64px of scroll, the 0.22s page cross-fade, 0.2s link and button feedback. No load choreography. Under reduced motion the stars hold still, there are no meteors and no cross-fade.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
