# Dealership Homepage

> Built to Alex's design system. The rules are **not vendored here** — they are
> resolved live, so this project never drifts from a stale copy.

# DESIGN DNA

**Read before producing anything visual** — a page, a component, a scene, CSS,
tokens, an image — and before any art direction, palette, type scale, spacing
ramp, motion or composition decision.

1. `/Users/alex/Desktop/WORK/design_dna/TASTE.md`
   — the manifest: operating rules, the two tiers, the Design Read, the dialect index.
2. `/Users/alex/Desktop/WORK/design_dna/.claude/rules/design-dna.md`
   — the build standard, `DNA1`–`DNA94`.
3. `/Users/alex/Desktop/WORK/design_dna/skills` — load the skills the task actually touches.
4. Fallback if this machine has no working copy: https://github.com/Sigovs/design_dna

**Say which path resolved, in one line, at the top of the report.**

## For scroll-driven or cinematic work

Load the **`scroll-site`** skill first. It carries the stack, the scaffold, the
concept gate and the definition of done.

## Stack

Vite + React 19 + GSAP 3.15 / ScrollTrigger (`@gsap/react` `useGSAP`).

**Lenis is the scroll layer (DNA90)** — added 2026-09-30 on Alex's direct request
("add Lenis on scroll"), superseding the earlier native-scroll yield. It lives in
`src/motion/scroll.js`: gsap.ticker loop (`autoRaf: false`), off under reduced
motion, native touch, `data-lenis-prevent` on the mobile menu and vehicle dialog.
Every in-page link and programmatic scroll goes through `scrollToEl` / `scrollToY`.

## The concept gate

**`BRIEF.md` is complete before the first line of markup (`DNA1`).** An empty
section in it is an unfinished gate, not a detail to fill in later.

## Order of authority

1. Truth and access — contrast, provenance, reduced motion, discoverability.
2. `TASTE.md` and the INVARIANT tier of the skills.
3. The build standard, `DNA1`–`DNA94`.
4. The selected dialect, and this project's own direction below.
5. Plugins — `frontend-design`, Scrollcraft, `threejs-webgl`,
   `gsap-scrolltrigger`. **Reference only. They bind nothing** and are never the
   reason for a design decision. Neither is a library name.

## Working style

Never ask yes/no or confirmation questions to resolve taste — make the senior
call and note it in the report. Questions about **facts** — scope, content,
constraints, contradictions, missing assets — are expected. Three at most.

## Project direction

Independent dealer homepage (Porsche, Mercedes, Lexus, Honda, Toyota; classic
American muscle; consignment; service/restoration/paint/body; finance).

- **Business name: CAR LOFT** (confirmed by Alex, 2026-09-30 — this supersedes the
  earlier "CAR LOFT is a different project" rule and the temporary "DEALERSHIP"
  wordmark). Domain carsloft.com. Logo pending (wordmark set in type). All brand
  and contact data is centralised in `src/data/brand.js`.
- **Primary visual authority:** `reference/reff1.png` (approved direction).
  Bright white/very light grey, charcoal type, restrained muted blue actions,
  crisp borders, minimal radius, ONE dark section (Classics).
- **Required section order:** header · hero slider · inventory search · featured
  inventory · sell + consignment · classics (dark) · service · finance · about ·
  reviews · instagram · footer.
- **Motion is a core requirement:** line-mask headings, clip-path image reveals,
  two desktop sticky/pinned sequences (Sell/Consign sticky ~160–190vh; Classics
  pin ~+100vh), `gsap.matchMedia()` for desktop/mobile/reduced motion.
- **Content provenance:** all business info, reviews, vehicles and prices are
  placeholders in `src/data/`, visibly marked. No invented claims.
- Photography copied from WORK into `public/assets/` (never runtime WORK paths).
- Do not publish or deploy.

## Feedback log

- **2026-10-29, client on V1:** too much blue and grey in the backgrounds; dark/light alternation is
  fine; every car must be well lit (reference: clutchmotorsco.com). Built as a separate page,
  **`index_v2.html`** (Alex: "это index_v2 будет") — V1 `index.html` stays as it was. V2 = neutral
  dark family (no navy), blue only on primary actions/links, lit-car photography, one consistent
  studio set for inventory. Overrides: `src/data/v2/`, `src/styles/v2.css`, flag `src/data/version.js`.
- **V2 decisions (Alex, 2026-10-29):** actions are **monochrome** (ink on light, near-white on dark/photo,
  outline secondaries) — blue rejected ("этот синенький не очень уже"), then brown/cognac rejected; client logo (LOGO/) large and plate-less over the hero until
  the first scroll; hero copy on the vertical centre (landscape); Classics full screen.
  Reviews = ports of 21st.dev "Editorial Testimonial" + "Grainy Light Leak" (retuned warm silver,
  no pointer) in `src/components/v2/`.
- **V3 (Kirsten, 2026-10-29):** client still says V2 doesn't follow Clutch → **`index_v3.html` follows the
  clutchmotorsco.com LAYOUT** (dark header + CTA, showroom hero, brand marquee, In-stock card rail,
  alternating photo/copy splits, 4 feature cards, review cards, closing CTA band, sticky mobile bar).
  Separate app tree `src/v3/` (not overrides). Layout only — never their copy, numbers, ratings or lime accent.
  **Alex: "not one-to-one"** — keep Clutch's logic (dark, lit cars, inventory first, sell/buy paths, proof,
  one ask) in CAR LOFT's own expression: header clean over the hero with the large logo, dark bar from the
  first scroll; the V2 type voice (Archivo 800, Inter Tight) and the V2 motion; search in the hero; 3-up grid.
  **V3 accent (Alex): "not blue, not green, not brown"** → signal orange `--v3-accent #ff5a1f`, actions
  only (primary buttons, active chip, card arrow hover, section numbers).
- **2026-11-09 — the client is following V2** (`index_v2.html`, Alex sent the live link). V2 is the
  working mockup; V3 stays as an exploration. **V2 is frozen; the next round is `index_v2_2.html`**
  (Alex: "делаем копию, называем index_v2_2") — a layer on top of V2: `data-variant="v2_2"`,
  `src/styles/v2_2.css`, flag `V2_2` in `src/data/version.js`. Never edit V2 for V2.2 work.
- **V2.2 brief = client ticket "nov changes 9th.pdf"** (AAN #48798, 2026-11-09): Miami Blue accent (Clutch-style
  use), larger logo with "shine" and the car to the right of the wordmark (`LOGO/logo vert.svg`), red Porsche
  hero, scrolling brand bar (MB, Porsche, Toyota, Land Rover, Chevrolet, Ford, Mazda, Audi, Honda, BMW,
  Cadillac), grey inventory ground, About with a red Porsche + blue MB AMG, footer cars that pop.
- **2026-11-12 — V2.3 (`index_v2_3.html`)** (Alex: "take the published V2.2 as the base, make v2_3"). **V2.2 is
  frozen as published** (7733ba9, https://sigovs.github.io/CARLOFT/index_v2_2.html). V2.3 is a layer on top of
  V2.2: `data-round="v2_3"`, `src/styles/v2_3.css`, flag `V2_3`, logos `carloft-logo-*-v23.svg`. It holds the
  client round of 12 Nov: section titles (Featured inventory, Sell or consign), straight brand bar without boxes,
  "Classic cars. Timeless character.", blue footer logo, and the accent below. Never edit V2.2 for V2.3 work.
  **V2.3 accent = Miami Blue = the client's "Malibu Blue" = `#008CC1`** (Alex, 2026-11-12; V2.2 keeps #14f3ff). One
  colour for the whole site incl. the logo name. Dark label on fills (5.2:1; white is 3.8:1, fails); as text on
  dark 5.0:1; on the light inventory grey it is 2.4:1 → titles there use `#007aa9` (3.1:1).
  **Design system:** https://claude.ai/artifact/AfbzuQ163BfXn2QGDeq4zt — type roles are LOCKED there; a font or
  heading change is a change to the system first, then the site.
- **V2.2 state (2026-11-10):** all 7 ticket points done + Alex's tweaks; live at
  https://sigovs.github.io/CARLOFT/index_v2_2.html (deployed from `v2` @ 7733ba9). Alex's own images in
  `LOGO/` are the sources for About, footer and Classics (processed: dark ground extended for air, car
  never under the copy). Brand bar = brutalist tape tilted −2.5°, grey/dark pills; inventory on #cfcfcb with
  white cards + hover shadow; Sell headline changes per step; seamless About→Reviews and Instagram→footer.
  **Logo (V2.2, Alex — final): VERTICAL before the scroll** (`LOGO/logo vert.svg`, name in the Miami Blue
  gradient, drawn as is); once scrolled the horizontal with the same gradient name (car right). Never a
  white version in the header.
  No glow (Alex: "убери glow" — tried as a neon halo, removed); no effects inside the mark either. **Rejected:** chrome gradient / light sweep INSIDE
  the logo ("какой shine внутри?!"), and a logo hanging below an empty header slot.
- **2026-11-16 — V5 (`index_v5.html`)** (Alex: "делай следующий v5"): a layer on top of the published V2.3
  (`data-release="v5"`, `src/styles/v5.css`, flag `V5`, `logoV5`). **V2.3 frozen.** Client: they liked V2.2's
  colour → the accent is the V2.2 Miami Blue **#14f3ff** again (dark labels on fills; the logo name in the
  #14F3FF → #0090C4 gradient = the client's "shine"; footer mark in the same gradient). The #008CC1 round is
  rejected. Menu links in Miami Blue (hover white). Scrolled bar: car 1.5× larger in the horizontal lock-up
  (`carloft-logo-horizontal-v5.svg`, 1386×255) and a 2px Miami Blue line under the bar. Inventory title on the
  light grey: ink #17191c, not a second blue (#14f3ff there is 1.3:1; #007aa9 read as "a different blue").
  Header taller with air below the content (Alex: "чуть пошире, space снизу"): +14px desktop, +8px phone (`--header-air`).
  **SRP + VDP (2026-11-16, Alex: "делаем SRP, VDP, симулируем машины")**: `inventory_v5.html` + `vehicle_v5.html?id=`
  (`data-page`, `src/v5pages/`, `src/components/v5/`, `src/styles/stock.css`, data `src/data/v5/stock.js`, 21 simulated
  cars). Grey ground, white panels, ink titles, Miami Blue only on the one filled ask. Home V5 cards link to the VDP,
  Inventory / View All → SRP; inner pages: solid bar from the start, links go back to index_v5.html sections.
  **SRP/VDP decisions (Alex, 2026-11-16):** no filter sidebar ("hello from 2000") and never a box with its own inner
  scroll; make chips row + Filters + a designed sort menu (never the native select list); the rest in an inline
  accordion under the head row, across the page (2026-11-17; the right slide-in drawer rejected) — row 1 price / year /
  mileage sliders, row 2 body / transmission / drivetrain pills, row 3 colour swatches with words; make lives only in
  the chips row. Filters sits at the left of the make-chips bar (NOT sticky — Alex); makes WRAP to more lines on 768+ (more makes
  to come), scroll sideways on phones; sort lives in the title row beside "Inventory · N cars of 21"; the accordion
  opens under the bar. VDP: info ON the page (payment estimator, trade-in form, all photos — as on the other dealer
  VDPs), no tiles that send you away; CARFAX = the official "Vehicle History Reports" logo, centred, no arrow.
  "Ask about this car" (and the CARFAX row, topic pre-ticked) = a right slide-in panel WITH the form (2026-11-17);
  Similar cars on the dark #0f0f10 straight into the footer. "Value your trade" = one dark card on the home Reviews ground (graphite + light pools + grain): promise +
  01/02/03 steps left, the car in its own form plate right (2x2 fields, condition toggles, near-white ask); the ask opens
  the panel with Trade-in ticked and the car in the message. The car bar (VDP): rises from the bottom once the summary's asks
  scroll away (car, price, Call, Ask), hides at the footer. Every dark surface on the VDP (payment plate, trade card,
  car bar) = the grainy Reviews ground. Save · Share · Text to phone = one quiet row at the foot of the
  summary (Save in localStorage, Share = share sheet / copy link, Text to phone = number field; mockup sends nothing). No focus ring on script-focused
  jump targets (tabindex -1) — it drew a Miami Blue stripe over the footer.
  **V5 cards and panels: 12px radius** (buttons stay rectangles).
- **2026-11-17 — V6 (`index_v6.html`, `inventory_v6.html`, `vehicle_v6.html`)** (Alex: "делай в 6 для всего"): client
  round on the SRP + VDP, a layer on top of V5 (`data-edition="v6"`, flag `V6`, `src/styles/v6.css`, `src/components/v6/`,
  search in `src/data/v6/search.js`; stock.js URLs follow the flag). **The _v5 pages are frozen.** SRP: every filter a
  designed dropdown (never the native list) — Make, Model (grouped under make, "Ford GT" when picked), Year from/to,
  Mileage, Body, Transmission, Drivetrain, Exterior color; **no price filter** (price stays in the sort); no sliders,
  bubbles or swatches. Every list is built from the stock with a count per option — the dealer feed carries its own
  spellings ("8-Speed Automatic"), so no list is fixed. The make chips row stays, synced with the Make dropdown.
  VDP: **Specs before Description** (section renamed "Specs"; the V5 component branches on `V6`).
- **2026-11-19 — V6 mobile round** (client, Gus on his phone; live at https://sigovs.github.io/CARLOFT/index_v6.html):
  graphite mobile menu, the bar kept on screen in the open menu (scroll lock on the root — html is overflow: clip),
  horizontal logo on phones from the top, About on near-black with the cars centred, Sell photo 4:3 like Service,
  hero car lower with the 01/03 pill hidden on phones (swipe stays). **V6 is now frozen.**
- **2026-12-15 — V7 (`index_v7.html`, `inventory_v7.html`, `vehicle_v7.html`)** (Alex: "делаем v7"): a layer on top
  of the published V6 — the pages keep `data-edition="v6"` (every V6 rule applies) and add `data-cut="v7"`; flag `V7`,
  `src/styles/v7.css` scoped to `:root[data-cut='v7']`; stock.js URLs follow the flag. Inner pages reuse `src/v6pages/`.
  **Finance: "Financing available" + the dealer's lenders** (client): Capital One Auto Finance, Westlake Financial,
  Credit Acceptance, Ally Auto, Santander Consumer USA, Woodside Credit — data and provenance in `src/data/v7/finance.js`.
  Idea: financing for every car on the lot, classics included (Woodside's own site: "Exotic, Classic & Collector Car
  Financing"). **Six cards with grey logos + a caption** (Alex: "grid из 6 cards с подписями"): logo files supplied by
  Alex (`FINANCE LOGOS/` → `public/assets/lenders/`, all drawn as a CSS mask in one grey, equal optical area, ≥ 24px air
  at the card sides); the caption = the lender name at the 14px floor, darker than the logo but at the AA minimum
  (#807f7b, 4.6:1) — "smaller still" was met by growing the logos, not by going under 14px. 3 columns / 2 / 1 (a
  container query; one row per card, logo left, on phones); every name on one line; each card links out (new tab).
  No Woodside note (Alex: they did not ask for it). Fine print "Approval, rates and terms are set by the lender." at body size.
  "Ask About Financing" stays the one ask. Heading "Financing available. / Classics included."; the Classics chips gain
  "Finance". **Finance is its own section** (Alex: "сделал бы FINANCE отдельной секцией") — V7 renders Service.jsx +
  Finance.jsx instead of the V6 pinned chapter — and **the two are a checkerboard, each with its own photo** (Alex:
  "left фото | text, text | фото под ним"): from 1024 both split at exactly 50% of the section, so the photo corners
  meet at one point; below 1024 both stack, photo edge to edge, on the same tokens. Finance photo = the red Lexus LC
  from the V2 hero set (same graphite studio as the Service lift; the dim cockpit was against "every car well lit").
  Both dark, on graphite (About too, so the seam is one ground). Finance car zoomed in (Alex: "приблизь машину");
  the photo is a derived taller frame (`finance-v7-lexus`). Photo reveal = the Czinger rake (`data-reveal="rake"`, a
  slanted clip wipe + settle, from Czinger home_v2 beatScroll; fade on phones). Rejected reveals: seam + light ("no
  creative"), garage doors, a plain diagonal. Rejected: a logo wall, a lender marquee (the brand bar already spent it), sorting lenders by credit tier,
  Finance as a photo-less light band (Alex wanted the photos).
- **2026-12-16 — V7 approved and frozen; V8 = the inner pages** (Alex: "dropdowns: Inventory → featured, sold; the
  other sub pages: Sell & Consign, Classics, Service, Finance, About → map and address"). A layer on top of V7
  (`data-run="v8"`, flag `V8`, `src/styles/v8.css`, `src/components/v8/`, `src/v8pages/`, data `src/data/v8/views.js`):
  `index/inventory/vehicle_v8.html` + `sell/classics/service/finance/about_v8.html` (`data-page` picks the page).
  **Inventory dropdown** = a disclosure button (hover, click, keyboard; Escape returns focus) opening a graphite plate:
  All inventory · Featured · Sold, each with a car photo and its count; on phones the three are chips under Inventory.
  The other menu items go to their own pages. **Sold** = 6 of the simulated cars (`SOLD_IDS` in stock.js), out of the
  V8 search (`live`), shown with a SOLD plate, no price, no VDP; **Featured** = the home seven + 911 Sport Classic + GT3.
  Views = `inventory_v8.html?view=featured|sold`, tabs under the SRP title. **Section pages**: dark graphite, a page
  head of text | the home section's photo (50% split, eased fade at the foot, framed closer per page), then content
  bands and an enquiry card (the VDP trade card; a mockup that says nothing was sent); `#<form>?topic=` pre-ticks a
  topic. About = address, phone, email + a Google map (grey-inverted), five doors to the other pages; no hours (not
  published). Copy only from the home sections — no invented claims. Every home-page ask links to the page that
  answers it (`linkTo()` in stock.js; Alex: "link everything to the index"). Sell / Consign steps = title + one line
  of what happens, the PRESTIGE "sell your car" grammar (Alex: "look at our other projects"); the two cards align.
- **2026-11-12 — V4 (`index_v4.html`)** (Alex: "делай из v3 v4"): a copy of the V3 app tree in `src/v4/`
  (AppV4, useV4Motion, v4.css — class names keep the `v3-` prefix, each page loads only its own CSS).
  **V3 is frozen**; the next work on the Clutch-layout line goes into V4.
- **Rejected pattern:** rule/bar decorations in eyebrows ("без этих долбаных полосочек") — labels are
  number + word only. Italic serif accent words in headings rejected as "Claude slop" — one heading
  voice, no italics. Photo edges into the ground: long eased fades, never a short cut ("как топором").
  Never glue elements to each other (search fields, controls, tiles): always a visible gap
  (≥ 8px) — "сделай space, не приклеиваем элементы друг к другу". Also: a text panel over a photo where the car is hidden or tiny (V3 About, grey daylight).
- **Rejected pattern:** blue-cast grounds (sky-dominated heroes, navy tabs/pills, blue gradient pools,
  dusk footers) and cars that are small, grey-on-grey or dimly lit.

