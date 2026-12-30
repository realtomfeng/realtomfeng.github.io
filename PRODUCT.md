# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS, no build step. Hosted on GitHub Pages with the custom domain www.realtomfeng.com (`CNAME`). Deploys on push.

## Users

Primary: Pokémon and other trading-card-game collectors holding a raw card and deciding whether it is worth the grading fee before they submit it. They arrive from an App Store listing, a search, or a link, and want to know what the app does and when they can get it.

Secondary: sports card collectors with the same question; people checking who is behind the app (App Store reviewers, press, curious collectors).

## Product Purpose

This is the website of Made of Stardust LLC, a one-person app studio run by Tom Feng. It presents the studio, the apps it makes (today two: Grade Expectations and Social Medium), and the person behind it. Success: a visitor understands what Grade Expectations does, sees that it is coming soon, knows who makes it, and can reach the studio by email.

## Positioning

Grade Expectations measures a card's centering from a photo: it detects the card's edges and borders automatically, lets the collector fine-tune the lines, and reports left/right and top/bottom ratios compared against PSA, BGS and CGC centering standards, before the card is sent in.

## Operating Context

Collectors check centering at a desk or table with the card in a sleeve or top loader, phone in hand, before filling in a grading submission. Grading costs money per card and takes weeks, and centering is one of the criteria graders score.

## Capabilities and Constraints

- Grade Expectations is an iOS app. Status: coming soon. There is no App Store link yet.
- Flow: take or pick a photo → automatic edge and border detection → optional manual adjustment → left/right and top/bottom centering ratios → comparison with PSA, BGS and CGC standards.
- The studio, not an app, owns the site. The home page (`index.html`) is the studio's index: each app is an entry under Apps that links to its own page. Grade Expectations lives at `grade-expectations.html` (moved off the home page 2026-12-29) and Social Medium at `social-medium.html`. Earlier apps (MTG Trade, Mapthegram, SweatrWeathr) are retired and must not appear.
- No resume or employment history on the site.
- Contact is one email link. No phone number, contact form, map, or social links.
- Data practices (owner's draft of 2026-12-12 in the app repository, `docs/pregradeprivacy.html`, checked against the app's source 2026-12-29): card photos, sessions and settings stay on the device; no account and no server; the free version shows ads through Google AdMob, with Google's User Messaging Platform and Apple's App Tracking Transparency prompt; no ads are requested or shown while Pro is active; no analytics or crash-reporting SDKs of the studio's own; purchases through Apple (Pro monthly, Pro yearly, Lifetime Pro); Import from Link downloads straight from the linked site, including eBay listings; access to the camera, the photo picker, add to Photos and the clipboard. The policy lives at `grade-expectations-privacy.html`; `privacy.html` redirects to it.
- Support lives at `support.html`: the email address plus short answers drawn only from the facts above. It promises no response time and names no restore-purchases control, versions or supported devices.
- Undecided: release date, prices and iPad support. The app is not offered in the EEA, the UK or Switzerland, where Google requires an ad consent message.

## Brand Commitments

- Company name: Made of Stardust (legal name Made of Stardust LLC, used in the footer/copyright).
- App name: Grade Expectations (renamed from Card Centering Pre-Grade on 2026-12-17).
- The homepage is company first; the About section features Tom Feng personally: iOS developer, based in New York City, founder of the studio.
- Approved app description: "Measure left/right and top/bottom centering on Pokémon, sports and TCG cards and see how it stacks up against PSA, BGS and CGC standards before you send it in."
- Made of Stardust is not affiliated with PSA, BGS or CGC; the site says so.

## Evidence on Hand

- Supplied by the owner (2026-12-26, in the app repository's `Design/` folder) and published in `assets/grade-expectations/`: the app icon, three App Store preview recordings (Curved Edges, Border Precision, Surface Assist) with poster frames, and ten iPhone App Store screenshots. The card in them, Sunfall, is an original generated sample. The sample card in the app page's hero (Moonridge Drake) is authored demonstration material and stays labeled as sample.
- None of the following exist and none may be invented: ratings, reviews, testimonials, download or user counts, pricing, a release date, press, grade guarantees, or accuracy figures.

## Product Principles

1. Claim only what the app does: it measures centering; it does not predict or guarantee a grade.
2. The app is the proof of the studio; show the mechanism rather than describe the company.
3. One person makes this, and the site says so plainly.
4. Leave room for a second app without restructuring the page.
