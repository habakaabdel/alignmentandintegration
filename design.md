---
version: alpha
name: Alignment Integration
description: Warm linen ground, soft charcoal type, deep sage marks. These are the default tokens on :root in styles.css; the page themes and every rule are in the sections below.
colors:
  primary: "#2d4a3e"
  primary-deep: "#1d332a"
  secondary: "#3a5a40"
  neutral: "#f7f6f2"
  surface: "#ffffff"
  surface-deep: "#f0eee7"
  on-surface: "#1c1d1c"
  on-surface-muted: "#5e605d"
  on-surface-navy: "#1a1f2e"
  trace-raw: "#2f4e7a"
  line: "#d8d6ce"
  line-strong: "#717d76"
  line-soft: "#e8e6e1"
  sage: "#7c9082"
  sage-deep: "#637468"
  tint-sage: "#ced4bf"
  tint-moss: "#bfc9bb"
  tint-stone: "#e8e6e1"
typography:
  h1:
    fontFamily: Plus Jakarta Sans
    fontSize: 3.5rem
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.01em
  h2:
    fontFamily: Plus Jakarta Sans
    fontSize: 2rem
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.01em
  h3:
    fontFamily: Plus Jakarta Sans
    fontSize: 1.3125rem
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.01em
  lead:
    fontFamily: Plus Jakarta Sans
    fontSize: 1.3125rem
    lineHeight: 1.65
  body:
    fontFamily: Plus Jakarta Sans
    fontSize: 1.0625rem
    lineHeight: 1.65
  small:
    fontFamily: Plus Jakarta Sans
    fontSize: 0.9375rem
    lineHeight: 1.65
  label:
    fontFamily: IBM Plex Mono
    fontSize: 0.8125rem
    letterSpacing: 0.04em
  micro:
    fontFamily: IBM Plex Mono
    fontSize: 0.75rem
    letterSpacing: 0.04em
rounded:
  sm: 6px
  md: 12px
  card: 16px
  pill: 999px
spacing:
  s1: 0.25rem
  s2: 0.5rem
  s3: 0.75rem
  s4: 1rem
  s5: 1.5rem
  s6: 2rem
  s7: 3rem
  s8: 4rem
  s9: 6rem
  measure: 1100px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.neutral}"
    rounded: "{rounded.pill}"
  button-primary-hover:
    backgroundColor: "{colors.primary-deep}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.card}"
---

# Alignment Integration, design record

What `styles.css` and the pages do today. When the code and this file disagree, the code is right and this file is out of date; fix it in the same change.

The block above the title holds the default `:root` values in the DESIGN.md format, so a reader gets exact values before the prose. It is a copy: `styles.css` owns every value. The four heading and lead sizes are the top of each `clamp()`; the Type table below has the full ranges. The leaf radius (`24px 4px 24px 4px`) and the gutter (`clamp(1.25rem, 4vw, 3rem)`) are not single sizes, so they are in the sections below only. Check the block with `npm run lint:design` after any change to this file.

The look: a warm linen sheet, soft charcoal type, deep sage marks. One grid, one type system, one monogram. A page that wants its own ground moves only the ground and the accent through a `data-theme` token block. Soft background scenes move behind the content; the content never depends on them.

Since 2026-11-27 the home page is two doors (see Structure, ruled 27 November 2026, below). It overtakes the four doors of 11 November.

Since 2026-11-11 the home page is organized by the visitor and their problem: four doors, with the method under every door (see Structure, ruled 11 November 2026, below). The service pages stay as built and sit under the doors.

Since 2026-11-01 the site is one simple home page and one landing page per service (Brief 109): Reporting alignment at `/reporting/`, Video at `/video/`, Events at `/events/`, Software builds at `/demos/`. The doors are services, not audiences; clients are anyone. Every service page ends at its own contact section. The home page took comp G (his pick, 1 November 2026) on 2026-11-02: a deep sage band, seven cards and a start card, on the existing tokens and components; see The home page below. The service pages keep the earlier look until he picks for them.

---

## Do's and Don'ts

The never lines from the sections below, in one place. Each line names the section that owns it; when a rule changes, change it there first and here in the same change.

- Don't put text in `--sage` or on it; sage text uses `--sage-deep`, and not on `--panel-deep` or a tint. (Colour)
- Don't move `--ink` or `--ink-muted` in a theme block; a theme reassigns the ground and the accent only. (Colour)
- Don't put text on `--line`, `--line-strong` or `--line-soft`. (Colour)
- Don't add a second ground, a dark mode or gold. (Colour)
- Do keep text at 4.5:1 or better, and text dimmed with `opacity` on a `--mark` fill at 0.8 or above. (Colour)
- Don't load Google Fonts; the two families are self-hosted. (Type)
- Don't use `--mono` for words a visitor reads to act. (Type)
- Do write sentence case everywhere, headings and buttons included. (Type)
- Don't add a background scene or entrance motion; motion is for feedback when something changes. (Pages and themes, Motion)
- Don't ship any of the 15 design tells in the web-design-tells checklist. (Structure rules)
- Do keep one `h1` per page and no skipped heading levels. (Structure rules)
- Do keep the site working with no JavaScript. (Structure rules)
- Do check 375px and 1280px on any change, with no sideways scroll from 360px and tap targets of at least 44px. (Structure rules)
- Don't add analytics, advertising trackers, a third party script or a cookie. (Structure rules)
- Don't write new marketing sentences; public sentences are his, and a missing one is a visible `[NET-NEW n]` placeholder. (Content rules)
- Don't mention AI tools or automation in site text. (Content rules)
- Don't use em dashes or the words listed under Content rules, comments and metadata included. (Content rules)
- Don't name a client or an employer; sectors only. (Content rules)
- Don't publish outcome numbers, user counts, "in use" or "trusted by". (Content rules)
- Don't state a price or a range other than the ones listed under Content rules. (Content rules)

## Pages and themes

| Page | `data-theme` | Background scene |
|---|---|---|
| `/` | none (`body.home`, which only widens `--measure`) | none. The band (`.masthead` and `.home-hero` on `--mark-deep`), the four doors (`#fit`, four `.home-card`s), How we work (`#how-we-work`, three `.beats`), the proof strip (`#work`), contact |
| `/reporting/` | `organizations` | none. The Reporting alignment page; it was `/organizations/` until 2026-11-01 and keeps that theme block |
| `/reporting/readiness-check/` | `organizations` | none; its own scoped styles (`rc-` classes) and `check.js`. Reached from `/reporting/`; see The readiness check below |
| `/organizations/sample-diagnosis/` | `organizations` | none; its own scoped styles. Reached from `/reporting/` |
| `/video/` | none | none; a small scoped `<style>` block. The Wolfe Retreat video (the short and the tour) and the Brain to AI reel, each a local 540 by 960 mp4, and a marked `.slot` for the case study that has no files yet |
| `/events/` | none | none. New on 2026-11-01; filled on 2026-11-05 except the proof slot, which stays a placeholder |
| `/demos/` | none | none. The Software builds page; the five demos, the barbershop quote, the bounds line |
| `/privacy/` | none | none |
| `/about/` | none | none. Since 2026-11-01, five sections for a customer of any service: who we are, the four doors, how we work, the proof, contact. One small scoped `<style>` block for the portrait grid |
| `/anchor/` | none | none. One small scoped `<style>` block for the never list, which reuses `.builds` rows without headings. Hero, `.steps` and `.builds` only |
| `/neural-networks/` | none | none. One small scoped `<style>` block for the film frame (`.film`), a 16 by 9 still with a play mark that becomes the YouTube player on click. Hero and three films only |
| `/the-whole-picture/` | none | none. The same scoped `<style>` block for the film frame (`.film`) as `/neural-networks/`. Hero and one film only |
| `/community-social-services/`, `/ai-readiness/`, `/ai-readiness/start/` | Retired 2 November 2026 on Abdel's word; 301 to `/reporting/` and the home page in `netlify.toml`. | |

`/organizations/` and `/videos/` answer 301 to `/reporting/` and `/video/` from `netlify.toml`; the sample diagnosis keeps its old path, so the organizations rule is exact rather than a splat.

No page has a background scene. The fluid wave canvas (`#nature-canvas`), the home ecosystem (`eco.js`, Three.js) and the demos scene (`scene.js`) were removed on 2026-11-07 on Abdel's approval: ambient motion where nothing changes is tell 13 in the web-design-tells checklist. Do not add a background scene back.

The demos under `demos/<name>/` are self-contained. They carry their own stylesheets (none loads Google Fonts since 2026-11-07, and they follow the web-design-tells checklist too), their own scripts, and no site nav. Nothing in this file applies to them.

## Colour

Default tokens on `:root`:

| Token | Value | Use |
|---|---|---|
| `--paper` | `#f7f6f2` | page ground |
| `--panel` | `#ffffff` | cards, offers, form inputs, figure plate |
| `--panel-deep` | `#f0eee7` | the about page photo band (at 70% via `color-mix`); the home bands moved to `--tint-sage` on 2026-10-12 |
| `--ink` | `#1c1d1c` | headings, body, focus ring |
| `--ink-muted` | `#5e605d` | secondary prose, labels |
| `--mark` | `#2d4a3e` | links, primary button, lead offer, indices |
| `--mark-deep` | `#1d332a` | hover for the above |
| `--second` | `#3a5a40` | monogram nodes, figure strokes |
| `--trace-raw` | `#2f4e7a` | the raw trace in the home hero figure only |
| `--line` | `#d8d6ce` | hairlines, card borders, input borders |
| `--line-strong` | `#717d76` | home segment cards, tick marks in the section rule |

Sage Garden additions, 2026-10-12. Taken from the Sage Garden theme on 21st.dev and added alongside the tokens above, which do not change. In use: `--tint-sage` on the home claim and engine bands (at 70% via `color-mix`). On the claim band `--ink` reads 12.3:1, `--mark` 7.1:1 and `--ink-muted` 4.6:1; the engine band's text sits on its frosted islands, not on the tint. The rest are available for new work.

| Token | Value | Use |
|---|---|---|
| `--sage` | `#7c9082` | dusty sage for fills, strokes, figure marks, the monogram; never text |
| `--sage-deep` | `#637468` | sage that carries text: links, button fills with paper text |
| `--tint-sage` | `#ced4bf` | the claim and engine bands on home; soft sage band or card fill |
| `--tint-moss` | `#bfc9bb` | a second, cooler sage fill |
| `--tint-stone` | `#e8e6e1` | neutral stone fill, quieter than `--panel-deep` |
| `--ink-navy` | `#1a1f2e` | navy-tinted text, an alternative to `--ink` |
| `--line-soft` | `#e8e6e1` | lighter hairline than `--line` |

Contrast, measured 2026-10-12 against the 4.5:1 floor for text:
- `--sage` is 3.4:1 on white and 3.15:1 on `--paper`, so it never carries text and never sits behind text.
- `--sage-deep` is 4.97:1 on white and 4.5:1 or better on every page `--paper` (4.59 default, 4.58 `individuals`, 4.50 `organizations`, 4.52 `community`, 4.57 `ai-readiness`). It drops to 4.28:1 on `--panel-deep` and below 4:1 on the tints, so no sage text on those.
- `--ink-navy` and `--ink` both clear 9.6:1 on every ground and tint above. Text on a tint uses one of them; `--ink-muted` falls to 3.72:1 on `--tint-moss`, so muted text stays off that fill.
- Text dimmed with `opacity` on a `--mark` fill stays at 0.8 or above: `--paper` at 0.8 on the `organizations` `--mark` reads 5.57:1, at 0.6 it read 3.9:1 (the reporting lead offer's tag until 2026-11-07). A rendered sweep of every page at 375 and 1280 on 2026-11-07 found no other text under 4.5:1.

Theme blocks on `body[data-theme="..."]` in use today:

| Theme | `--paper` | `--mark` | `--mark-deep` |
|---|---|---|---|
| `individuals` | `#f9f5f3` | `#7d3650` | `#592437` |
| `organizations` | `#f2f4f5` | `#2f4e7a` | `#1e3556` |
| `community` | `#f7f4ee` | `#2d4a3e` | `#1d332a` |
| `ai-readiness` | `#f8f5f0` | `#8a5420` | `#5e3812` |

`ai-readiness` also sets `--row-tint` inline on its page, and the landing page sets the motion kit's `--fill` and `--stroke` on its `body[data-theme]`.

`styles.css` still holds `enterprise` and `small-business` theme blocks (the `students` theme and its bordered-card treatment were deleted on 2026-11-07). No page uses them; those URLs now redirect in `netlify.toml`.

Rules:
- A theme block reassigns tokens only. `--ink` and `--ink-muted` never move.
- No text on `--line`, `--line-strong` or `--line-soft`; they are boundary colours.
- One ground per page. There is no dark mode and `prefers-color-scheme` is not read.
- No gold.

## Type

Self-hosted from `media/fonts/` with `@font-face` at the top of `styles.css`, `font-display: swap`, Latin subset. No Google Fonts request on any site page.

- `--sans`: Plus Jakarta Sans, variable 300 to 700. All prose, headings, buttons. `button` elements inherit it explicitly (browsers default them to a system font; the form submit buttons rendered in Arial until 2026-11-07).
- `--mono`: IBM Plex Mono 400 and 500. Indices, eyebrows, figure keys, offer tags, the nav toggle label, and the labels this file names on the home cards. Only these. Words a visitor reads to act (nav links, form labels, error lines, the footer legal line) are `--sans`; they moved off mono on 2026-11-07.
- Numbers that stack or sit in columns use tabular figures: mono numerals already are; a sans number in a column, counter or stacked comparison takes `font-variant-numeric: tabular-nums` (today `.step-n` and the sample diagnosis `.sd-key`). Numbers inside a sentence stay proportional.

| Token | Value |
|---|---|
| `--t-micro` | 0.75rem |
| `--t-label` | 0.8125rem |
| `--t-small` | 0.9375rem |
| `--t-body` | 1.0625rem |
| `--t-lead` | clamp(1.125rem, 0.98rem + 0.55vw, 1.3125rem) |
| `--t-h3` | clamp(1.125rem, 1.02rem + 0.4vw, 1.3125rem) |
| `--t-h2` | clamp(1.5rem, 1.24rem + 1.05vw, 2rem) |
| `--t-h1` | clamp(2rem, 1.45rem + 2.5vw, 3.5rem) |

Body line height 1.65, headings 1.2 at weight 600 with `-0.01em` tracking. The page `h1` (`.hero-title` on home, `.segment-lede` on the audience pages) uses `--t-h1`; `.segment-lede` adds `-0.022em` and caps at 20ch. Mono labels carry positive tracking, 0.04em to 0.14em.

Sentence case everywhere, headings and buttons included.

Wrapping, since 2026-11-07: `h1`, `h2` and `h3` carry `text-wrap: balance` so a heading never ends on one word; `p`, `li`, `dd` and `figcaption` carry `text-wrap: pretty`. Browsers without support wrap as before.

## Space, radius, surfaces

- Spacing on a 4px base: `--s1` 0.25rem through `--s9` 6rem (4, 8, 12, 16, 24, 32, 48, 64, 96px).
- Container `--measure` 1100px, gutter `clamp(1.25rem, 4vw, 3rem)`. `body.home` sets `--measure` to 1240px (comp G's container), so every `.wrap` on the home page, masthead and footer included, lines up with the cards.
- `.section` padding `clamp(2.5rem, 6vw, 6rem)`; `.band` 6rem.
- Radii: `--radius` 12px, `--radius-card` 16px (offers, islands), `--radius-leaf` `24px 4px 24px 4px` (home segment cards, the hero bezel), `--radius-pill` 999px (buttons), and `--radius-sm` 6px (added 2026-10-12 from Sage Garden, unused so far, for tags, chips and small panels). Inputs are 10px.
- Nested radius, since 2026-11-07: a surface that sits inside another, inset by the outer one's padding, takes the outer radius minus that padding, floored at 0 (`max(0px, outer - padding)`), so the two curves stay parallel. Today that is `.bezel-core` inside `.bezel`: the 24px and 4px leaf minus `--bezel-pad` (10px, 6px on the sample diagnosis below 40rem) gives 14px and 0. Elements that do not fill their parent (the 42px icon squares, inputs, buttons) keep their own radius.
- Surfaces:
  - `.island`: prose on home sits on solid `--panel`, 1px `--line`, card radius. No blur since the background scenes went on 2026-11-07.
  - `.bezel-core`: the one frame around a figure, a white plate on a `--line` hairline at card radius, no tray and no shadow. The double frame went on 2026-11-07 (tell 9 in the web-design-tells checklist).
  - `.offer` in a `.bento` grid: the lead offer spans two rows on `--mark` with paper text; the other two stack beside it. One column below 58rem.
  - `.build` rows and `.proof` panels carry the audience pages.
- Shadows exist but stay soft: `--lift` on the primary button only.
- The section rule: every `.section` that follows another gets a 1px `--line` hairline with a row of `--line-strong` ticks every 9px under it, at 0.75 opacity.

## Buttons and focus

- `.btn`: pill, `--t-small` at 600, with an optional round `.btn-well` holding an arrow that nudges 2px up and right on hover. Press scales to 0.98.
- `.btn-primary`: `--mark` ground, paper text, `--lift`; hover goes to `--mark-deep`.
- `.btn-quiet`: transparent with a `--line` border.
- Focus ring on everything: 2px `--ink` at 2px offset. Inputs use 2px `--mark` at 1px offset instead.

## Masthead and nav

Four items on every site page: Find your fit, Work, About, Contact (11 November 2026; the first item was Services). Find your fit is a `.nav-group` holding a nested `details.nav-sub-disclosure` that opens the four doors, each door's sentence split over the link and its `.nav-sub-note`: "I run an agency" to `/reporting/`, "I run a small business" to `/#small-business`, "I lead a team" to `/#team`, "We need a system of our own" to `/demos/`. Video and Events have no nav entry of their own; they are reached from door three, the proof strip and the footer; on a phone it is a plain indented sublist, from 56rem up it is a hover and focus panel. Work goes to the proof strip on home (`#work` on home, `/#work` elsewhere). Contact (`.nav-cta`) goes to the page's own `#contact` on home, the four service pages and the about page, and to `/#contact` on every other page. Below 56rem the row lives in a `details` disclosure labelled "menu" whose toggle is a plus in two hairlines; from 56rem up the panel is held open with `::details-content` and the toggle is hidden. No script is needed. `main.js` sets `aria-current` for in-page anchors and closes the panel after a link is used; `/reporting/` and its pages and `/demos/` hard code `aria-current="page"` on their own door (the about page does the same on About), and the group trigger carries the mark.

The landing page `/ai-readiness/start/` has no nav; the brand mark links home.

On the home page the masthead sits on the deep sage band (`body.home .masthead`): `--mark-deep` ground, no bottom hairline, paper brand and toggle, the monogram in paper with `--tint-sage` nodes. From 56rem the row's links are `--tint-sage` with paper on hover and current, the current rule is `--tint-sage`, and Contact's border is `--tint-sage` at 40 percent. Below 56rem the panel stays paper with its ink links, so only the brand and the toggle change. Focus rings on the band are paper; inside the paper panel and the white Services sheet they stay ink. Every colour is set explicitly because `--ink` and `--ink-muted` never move.

## Motion

Tokens: `--fast` 140ms, `--base` 240ms, ease `cubic-bezier(0.2, 0, 0, 1)`.

No entrance motion. The `data-reveal` and `.rise` reveal systems and their staggers were removed on 2026-11-07 (tell 13: animate only when something changes); content is on the page when it loads. Leftover `data-reveal` and `rise` attributes in markup do nothing. The word split (`.wsplit`) and the hero figure (`initPlot3D()`, `drawPlot()`) are still in `main.js` but no page carries their markup since 2026-11-01. The community page carries three `data-walk` walkthroughs driven by `wireWalkthroughs()`, with frames in `media/walk/`.

The landing page uses the vendored scroll-motion kit (`vendor/gsap.min.js`, `ScrollTrigger`, `ScrollSmoother`, `motion.js`, `motion.css`), tuned inline in its own `Motion.init()`. Its page classes are `lp-` prefixed so they never collide with sitewide names.

Under `prefers-reduced-motion: reduce` smooth scrolling is off and transitions are cut to 1ms. Nothing is only legible after it moves.

## Monogram

The sprout and lens mark on a `0 0 48 48` grid: an open ring ending in a node, a stem, one solid leaf, one outlined leaf, and a node at the solid leaf's tip. `.mono-mark` and `.mono-mark-fill` take `--mark`; `.mono-node` takes `--second`, so the mark follows the page theme. The favicon is the same geometry as an inline SVG data URI on a `#f7f6f2` rounded square. The community and demos pages add a `.segment-mark` from `brand/<page>/mark.svg`. Master files live in `brand/alignmentandintegration/`.

## Forms

- Home, the four service pages and the about page: the same `name="contact"` form, `data-netlify="true"`, hidden `form-name` input, `netlify-honeypot="referral-source"`, and a hidden `service` input naming the page it was sent from (Home, Reporting alignment, Video, Events, Software builds, About). `wireForm()` submits in place and shows the confirmation. While the request is out the button is disabled, reads the form's `data-sending` word ("Starting") and carries `aria-busy="true"`, which draws a small turning ring after the word (still under reduced motion); on failure the button comes back as it was and the error line shows. Motion on this site is for feedback like this, not decoration.
- Readiness check: `name="readiness-check"`, the same honeypot, one form around the twelve questions and the email fields. `wireForm()` handles it like the contact form, except the form carries `data-confirm-hides="#readiness-send"`, so only the email fields give way to the confirmation and the result stays on screen. Any form may use `data-confirm-hides`; without it the whole form is hidden as before.
- Landing page: `name="ai-readiness-consult"`, honeypot `company-site`, plain native POST.

## Structure rules

- One `h1` per page. Sections use `h2`, items `h3`. No skipped levels.
- A service page is: a `.section-segment-hero` (crumb, eyebrow, `.segment-lede`, `.segment-claim`, two buttons, the first to `#contact`), its sections, an `.also` list of the other three services, then the `.band.contact` section with the form. Every service page ends at contact. The about page follows the same shape, with the four doors in place of the `.also` list.
- The site works with no JavaScript: links navigate, the nav opens, forms post natively.
- Responsive from 360px with no horizontal overflow. Check 375px and 1280px on any change, 768px near a breakpoint. Tap targets are at least 44px; small links grow their hit area with a transparent `::after`.
- Design tells (ruled 2026-11-07): none of the 15 in the web-design-tells checklist (`~/.claude/skills/web-design-tells/SKILL.md`) appears on a site page, and that ruling overrides earlier settled comps where they carry one. Removed on that day: the margin index numerals (`.index`) and the spelled-out build labels (`.build-no`) on the service pages, the home card numbers, the icon squares on the home and sample diagnosis cards, the double frame, the `.proof` side stripe (now a 1px border all round), the outlined pill above the home headline, the glow on the lead offer, and the `.offer` hover lift. Kept on purpose: the `.island` and `.masthead` blur (they sit over a moving scene or a sticky bar).
- No analytics, no advertising trackers and no third party script. The Leadfeeder loader, its notice bar, the privacy page switch and the Quebec edge function were removed on his word of 23 November 2026; the site sets no cookies.

## Structure, ruled 11 November 2026

His word "Good" on the proposed hierarchy, 11 November 2026. The site is organized by the visitor and their problem first. The method sits underneath every door, not as competing services on top.

- **Top level.** The public line: "We help you run things the way you believe they should be run. Your people, your tools and your day to day work all pull in the same direction." Nav: Find your fit, Work, About, Contact.
- **Level 1, the four doors, in this order.** "I run an agency and reporting runs us" (reporting, data and strategy; the entry offer stays first: diagnosis and intervention, two weeks, $3,500 CAD flat). "I run a small business and my tools do not talk" (connect the tools they already have, a website if they have none; the three packages and their prices sit on this door). "I lead a team and people need to live our mission" (strategy, culture and marketing; video, gatherings and feedback are the methods here, not separate services; this is where Events goes). "We need a system of our own" (software built on basics the client controls; this is where the five demos go as proof).
- **Level 2, under all four doors, how we work.** Build it, when you need to own and control it. Connect what you already have, when that is enough. Bring in a partner tool, set it up your way and train your people.
- **Level 3, support, not top level.** Work: one proof item per door. About: who does the work, plus the brief Partners section. Contact: the same for everyone, a free 30 minute call, then a proposal.
- **What changed.** Video and Events lose their top level spot. Data and Strategy stay inside door one. Partnerships and small business websites get a place without diluting the agency offer.
- **Partnerships are not a fifth door.** Partners are a different visitor: one short section on `/about/#partners` (what it is, how we work, one contact path), linked from the footer as Partners. No `/partners/` page until that section has been tested.
- **Held off the site until each has its proof.** The team of specialists claim waits for a list: name, specialty, staff or partner or vendor, one proof item each. No finance lead and no privacy and security partner is named until that person has agreed to the wording and given a name, a title and a credential. The finance lead met this on 14 November 2026: El Sayed Habaka agreed to his page and contact going on the site (his son's word that day), title Finance Lead, credential CPA, CMA, shown as active on the CPA Ontario member directory (habaka-5okwf7); the about page names CPA Ontario without a link, his call on 14 November 2026. He is on `/about/` under Who does the work and has a card at `/card/el-sayed-habaka/`; his only contact is the company address, director@alignmentandintegration.com. His portrait is `/about/media/el-sayed-portrait.jpg`, cropped to 4:5 from the square photo he supplied (298 px source, so 238 by 298), and the same photo sits in his vCard. "Ultimate quality" is not published: it has no measure behind it. How we are paid on partner work is not stated until it is settled.
- **Approved on 12 November 2026, his words "both approved".** The tracking sentence on door two stands as written: "This site does not track you. If we build a site for you, we can add simple counts of visits and enquiries, only with your okay, so you can see which ads and posts bring in work." So does "Hosted on Canadian servers with security looked after": the host chosen for client sites has to keep that true, so the hosting choice is made from Canadian hosts only. Nothing from the first build of this structure (pull request 64, merged 12 November 2026) is still open.
- **Changed on 14 November 2026, his words "do all the alignment integration changes"**, said on a source review of the site that day. The first sentence of the door two tracking sentence, "This site does not track you.", is cut, which reverses that part of the 12 November approval: the notice bar, the footer sentence and `/privacy/` describe the one script that identifies visiting organizations, and the page no longer says two things about it. The rest of the sentence stands. Door one's second line now uses the contact section's sentences: "The initial consultation is free. A 30-minute call, then a proposal. A 50 percent deposit to start." The two "Open the page" links name their page: "Open Reporting alignment" and "Open Software builds". The proof strip on home runs in door order: the sample diagnosis, the Wolfe Retreat video, the demonstrations (`/about/` still carries the earlier order). `/reporting/` states the diagnosis and its price in the hero, in the door one sentence, as a `.section-intro` under the claim. The video prices on `/video/` carry CAD. A form that does not send gives the company address and is announced (`role="alert"`). On the demos page the proof cards and their button no longer move on hover and the corner ticks no longer scale. On the diagnostic and intervention map the goal and the nodes take the keyboard, the goal dialog takes focus when it opens, gives it back when it closes and closes on Escape. The door two price and fine print are 1rem at every width. No new sentence was written. The review's other wording (a new home headline, page title and description, a note beside the enquiry field, the readiness check labels, inclusions for the packages, an events example, captions for the videos) waits for his words or his facts.
- **Ruled on that build, 12 November 2026.** The small business price, his words: "use the kenora pricing for all small buisness". Door two carries the three packages: Basic at $360 CAD to build and $35 CAD a month, Orders and Bookings at $720 and $65, Online Store at $1,440 and $125. One price for every small business, wherever it is. The fourth highlight, support from Abdel in Kenora, came off the door, his words: "they may be smb outside kenora". The site names no town on the small business offer.

## Structure, ruled 27 November 2026

His words that day: "do we need to have like a simple 2 doors on the homepage ?", then his pick of comp D ("Build D"). This overtakes the four doors of 11 November on the home page and in the nav.

- **Two doors on the first screen.** Organizations and agencies on deep sage (`.door-org`), small businesses on clay (`.door-sb`). Each door carries its own headline, one sentence, the price as the largest thing on it, and buttons. The organizations headline is the page `h1`: "When reporting runs the agency, we put the agency back in charge." The small business headline: "One place where your customers book, order and pay."
- **Nav on every site page:** Organizations (`/reporting/`), Small business (`/#small-business`), About, Contact. Find your fit and Work are gone.
- **Home, in order:** the two doors, the three packages (`#small-business`), a customer's words with who does the work, The Alignment Brief, contact.
- **Type and actions on home.** Nothing under 18px. Every action is a button (`.door-btn`, squared at 4px, with an arrow). His words: "no words that small .. there should be buttons".
- **Clay is new.** `--clay` `#a8502a`, `--clay-deep` `#7c3716`, `--sand` `#f3e6d6` and `--bar` `#141614` are set on `body.home` only. White on clay reads 5.46:1.
- **Only real proof on home.** The Fahad Fadez quote with the logo and the two named people. The five demos left the home page, the nav and the proof lists; their addresses still work and `/demos/` is still reachable by address. The sample diagnosis stays, as a sample of what the client receives.
- **Removed.** The Wolfe Retreat video and the whole `/video/` page (his words: "skip wolfretreat and remove"); `/video/*` answers 301 to the home page. "Hosted on Canadian servers" came off because no Canadian host account exists yet; it returns when one does.
- **The Brief on home** shows the sign-up and the date issue one goes out. The issue gets its own page after it is sent. Read and Watch sections are not built yet.
- **Two inner pages redrawn the same day** on his words "this needs a full redesign" (the sample diagnosis) and "Yes, Reporting": `/organizations/sample-diagnosis/` and `/reporting/` carry `body.sd` and the `sd-` classes at the end of `styles.css`. Same rules as home: nothing under 18px, every action a button, bands of paper, sand and sage tint. The sample page says once at the top and once at the foot that the agency is made up. Reporting dropped What you might want, the four-step process, How the engine works, Where we have built and Other services; it keeps the diagnosis, the four situations, the two weeks, the three ways in, EMHware onboarding, Data (`#data`), Strategy (`#strategy`) and contact. Neither page uses the `organizations` theme any more.
- **Site copy** may be written by the desk in his style, and he reads it on the preview before a merge (his words: "use my words to guide your style but u can ccreate").

## The home page

Comp D, picked 27 November 2026. What it carries and why is in Structure, ruled 27 November 2026, above. Every rule is scoped on `body.home` or on a `door-`, `packs-`, `said-` or `brief-` class at the end of `styles.css`. Comp G (1 November) and the four doors (11 November) are in the git history.

## The about page

`/about/` is the company's page for a customer of any service, rebuilt on 2026-11-01 on the default tokens with the service-page components only. In order: a `.section-segment-hero` (crumb, eyebrow, the `h1` "One team for everything.", his translate-and-integrate line as the `.segment-claim`, Contact us and The services); Who we are (`.section-head`, then three `.beats`: the method, complexity to simplicity, alignment and integration); Find your fit (the positioning sentence, then the same four doors as home in `.segments.doors`, word for word; doors two and three link to their cards on the home page); How we work (`.process-grid` with four `.steps`: the call, the deposit, the work, finishing the job); Work with us as a partner (`#partners`, three `.beats`: what it is, how we work, the contact path; added 11 November 2026 and linked from every footer); Why trust the quality (the `.status` rows from the home proof strip plus the basketball league case study row, one sentence of the barbershop quote as a `.proof-quote` without the name or logo, and the `.offer-who` list beside the portrait in the page's own `.who` grid); then the `.band.contact` form with `service` set to About. The page loads `main.js` only; `about.css` and `about.js` went with the level map, the tabs, the ticker and the timeline.

His own sentences keep the first person singular; the company sentences (the positioning sentence, the deal path, the solutions-company line) say "we" or name the company. The employer's track record (the three case panels and the background timeline) is off the page until written clearance exists; PR 41 lists the removed sections. Photographs live in `about/media/`; only the portrait is on the page, the other files stay in the folder.

## The sample diagnosis page

`/organizations/sample-diagnosis/` was reworked on 2026-11-02 on his words of 1 November: "this page needs visuals throughout and less words after the first visual". Above and including the two process maps the page is as it was. Below them every section leads with a visual and the words are labels, numbers and at most one line of his per section; every word was already on the page. Everything is in the page's own `<style>` block on the existing tokens; no new colour, font or script, and `data-reveal` is the only motion.

- **The pull line** under the maps (`.sd-pull`): his "We will build within your systems..." sentence at `--t-lead` with a 3px `--mark` rule on the left.
- **The numbers**: three `.sd-measure` panels (Time, Data accuracy, Cost), one column below 62rem. Each is one inline SVG `role="img"` with an `aria-label` that states its numbers, plus a visually hidden table. The SVG has no `viewBox`: it is 100% wide with a fixed height and its geometry is in percentages of the width, so the text keeps its CSS size at every width. Before is `--ink-muted`, after is `--mark`, the empty dots in the grids are `--line`.
- **Hours, before and after**: two stacked bars on one scale (62 h is the full width, 18 h is 29 percent of it) with 2px `--panel` gaps between segments and the step number and hours in `--paper` inside each. `.sd-hours` is a size container: every segment is labelled from 760px, every segment of 3 h or more from 520px, below that every segment of 4 h or more carries its number and 6 h or more its hours. The key under each bar (`.sd-key`, two columns from 520px) carries every step name and its hours; the after key ends with the five steps deleted outright, struck through.
- **Pays back after 2.8 reports**: the saving per report ($1,848 each) as a `--mark` line with a dot at each report, the one-time fix ($5,180) as a dashed `--ink-muted` line, the crossing marked, a key with the fix broken out, and his "If you can set up something properly..." line as the caption (`.sd-say`).
- **What you receive**: three `.sd-card`s in the home card style (a 22px icon at 1.6px in `--mark-deep` inline before the title, no container), each with its title and one existing line.
- **The two weeks**: `.sd-timeline`, four nodes (a 40px `--tint-sage` circle with the counter) on a `--line-strong` rail, vertical below 48rem and horizontal from it, each with its name and one phrase cut from his sentence.
- Contrast on the `organizations` theme, measured 2026-11-02: `--ink-muted` 6.35:1 on a panel and 5.76:1 on the paper; `--mark` 8.43:1 on a panel; `--paper` 5.76:1 on `--ink-muted` and 7.64:1 on `--mark` (the segment labels); `--mark-deep` 8.12:1 on `--tint-sage`; `--line-strong` 4.29:1 on a panel and 3.89:1 on the paper (the axis and the rail).

## The readiness check

`/reporting/readiness-check/`, built 2026-11-10 from the question set he ruled on the 10 November walk: twelve questions in four groups, each with three answers worth 2, 1 and 0, a score out of 24, three levels (Aligned and Integrated from 19, Partly aligned from 10, Not aligned below), and the three lowest-scoring questions shown by their gap names, ties to the earlier question. The price line on the result is his ruling; `/reporting/` still owns the price.

- **All wording is in the markup.** Each question is a `fieldset.rc-q` with `data-q` (its number) and `data-gap` (its gap name); each level is a row of `table.rc-key` with `data-min`, `data-max` and `data-line`. `check.js` holds no copy except the three forms of the gaps heading, so the next question set (homelessness, ISC-funded, MCCSS-funded) is a new page of markup and no new script.
- **Without script** the page is the twelve questions and the email fields, and the form posts natively. With script the email fields wait behind "See my result", an unanswered question is marked "Not answered" and takes focus, and the result recalculates when an answer changes.
- **The gap sentences are not written yet.** Each gap can carry one sentence on what it usually costs an agency, read from `data-cost` on the question's fieldset. Until he says one, that gap shows its name alone; no placeholder is drawn (his screenshot of 10 November).
- **Layout.** One column capped at 46rem. An answer is a `.rc-a` label row on `--panel` with a `--line` hairline, at least 44px tall; the chosen one takes a `--mark` border and a 6 percent `--mark` wash through `:has(input:checked)`. The level is the result's `h2` at `--t-h1`, the score sits under it, and the three levels are a plain table with the current row in `--ink` at 600. No bar, no icons, no motion.
- Checked 2026-11-10 at 1280 and in the 375px iframe harness: no sideways scroll, twelve questions, the missing-answer state, the three score bands, the tie rule and the send confirmation.

## Content rules

- Canadian English, sentence case, first person plural.
- Public sentences on this site are his. Reuse a sentence already on the site, a verbatim ruling, or a plain label; cut and reorder, but do not write new marketing sentences. Where a sentence does not exist yet, the page carries a visible `[NET-NEW n: what it must say]` placeholder until he says it.
- Exception, 5 November 2026, the four service pages only: he asked for each service explained in full with examples, written confidently. The "What it looks like" scenarios, the Data, Strategy and Parts of systems sections and the filled Events lines are new sentences under that ruling. Scenarios describe the kind of work, never a named client, a testimonial or a measured outcome.
- Never mention AI tools or automation in site text.
- No em dashes, and none of: "leverage", "seamless", "empower", "transform", "cutting-edge", "unlock", or hype adjectives. Comments and metadata included. This is why the CSS uses `translate`, and why this file says so.
- No client or employer names. Sectors only. Nothing from Kenora Chiefs Advisory (name, logo or work) until written clearance exists; no EMHware logo until the countersigned agreement is in hand. The barbershop quote on `/demos/` predates this rule and stands until ruled; `/about/` repeats one of its sentences without the name or logo and links to `/demos/#customer`.
- No outcome numbers, user counts, "in use", or "trusted by". Built things are described as built, not in service.
- Every audience page states what we are not claiming, in a `.bounds` paragraph.
- The home page copy of 11 November 2026 (the public line, the two build paths, the door sentences, the three routes, the Partners section, the tracking sentence) was drafted in his marketing conversation that evening from his own lines, at his ask to reword them for the general public. He merged it on 12 November 2026 and approved the tracking sentence and the Canadian servers line the same night.
- Prices, the only public ones (ruled 2026-11-01): diagnosis and intervention is $3,500 CAD flat on `/reporting/`, with the initial consultation free; video is from $300 for a one-off and from $800 a month for a package, with two rounds of revisions; events are quoted one at a time; since 12 November 2026 the three small business packages on door two of the home page (Basic $360 CAD to build and $35 CAD a month, Orders and Bookings $720 and $65, Online Store $1,440 and $125), the same for every small business; everything else is quoted after a call. No other price or range anywhere.
- The deal path, where a page states next steps: a 30-minute call, then a proposal; a 50 percent deposit to start.
- The video proof is "the Wolfe Retreat video", never Wolfe Lodge.
- The positioning sentence, his words: "One team for everything: we align it and integrate it." (the price and quality claim was cut under the "remove fake stuff" ruling). Since 11 November 2026 it is on `/about/`; the home `h1` is the public line, and the brand line "Align what matters. Integrate how you move forward." stays in the page title and the share card.

## Known loose ends in `styles.css`

- `--slow` and `--ink-faint` are used but never defined.
- The old home hero and its figure (`.hero`, `.hero-title`, `.hero-grid`, `.hero-claim`, `.hero-actions`, `.figure-*`, `.stage`, `.pieces`, `.piece`, `.plot-*`, the `.wsplit` reveal) have no markup on any page since 2026-11-01. `.segments` still carries the about page's four doors.
- The header comment and a few section comments (the nav, the Student Pal embed) describe earlier versions.
- The unused theme blocks noted above, and `.tile` in the print rules, which no site page uses.

- **Home focus layout (November 2026).** The cards are split in two. `.home-cards-primary` leads: `.home-card-lead` (Reporting alignment, wide, 1.75rem name, `--mark` border), `.home-card-offer` (the diagnosis, on `--tint-sage`, with a `.btn-deep` Book the call), then Data and Strategy as ordinary cards. `.home-cards-other` follows under the quiet label "Other services" (`.h-quiet`): `.home-card-compact` cards with no line drawing. The start card is gone; the band carries Contact us and Book the call (`.home-hero-actions`).
