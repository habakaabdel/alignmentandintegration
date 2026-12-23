# alignmentandintegration.com

Marketing and demo site for Alignment Integration, a consultation and software development company. Static multi-page site, no build step.

## Pages

Since 27 November 2026 the home page is two doors: organizations and agencies, and small businesses. One landing page per service sits under the doors (Brief 109). Every service page ends at its own contact section. The structure and its rules are in `design.md` under "Structure, ruled 11 November 2026".

| Path | What it is |
|---|---|
| `/` | Home. Two doors on the first screen (organizations on deep sage, small businesses on clay), the three small business packages (`#small-business`), a customer's words and who does the work, The Alignment Brief sign-up, and the contact form. Comp D, picked 27 November 2026. |
| `/reporting/` | Reporting alignment. Redrawn 27 November 2026 in the home page look (`body.sd`). The diagnosis and its price, four situations, the two weeks, the three ways in (the $3,500 diagnosis is the only priced one), EMHware onboarding at $3,500, Data (`#data`), Strategy (`#strategy`), the tools to open, contact. Was `/organizations/`, which redirects here. |
| `/reporting/readiness-check/` | The reporting readiness check. Twelve questions in four groups, scored in the browser out of 24 into three levels, with the three lowest-scoring questions shown as gaps. Reached from `/reporting/`. The mental health and addictions question set is the first; another set is another page of markup. |
| `/organizations/sample-diagnosis/` | A sample of what the client receives: the three measures, the process before and after as two lists, the payback, what you hold at the end. Redrawn 27 November 2026 in the home page look; its styles are scoped on `body.sd` at the end of `styles.css`. The agency is made up and the page says so once at the top and once at the foot. |
| `/video/` | Closed 27 November 2026; 301 to the home page in `_redirects`. |
| `/events/` | Events. The six things we do at an event, what it looks like (four scenarios), how it works, a proof slot (still a placeholder), contact. |
| `/demos/` | Software builds. The five demonstrations, the barbershop quote, the bounds line, what we build (five scenarios), how a build runs, Parts of systems (`#parts-of-systems`), contact. |
| `/about/` | About, for a visitor from any door: who we are, the four doors, how we work, Work with us as a partner (`#partners`, linked from every footer), why trust the quality, contact. Ends at the same contact form as the service pages. |
| `/anchor/` | Anchor, the between-session exercise app, for a therapist. The opening line, the three steps of how it works, what Anchor never does, and two buttons out to the Anchor page at anchor-trial.pages.dev. Every line except "Licences are not on sale yet." and the button label is copied from the Anchor repo's `LANDING-WORDS.md`. Linked from every footer. No contact form. |
| `/neural-networks/` | Neural Networks x Psychology, the film series: one line and the three episodes. Each still becomes the YouTube player on click, so nothing loads from YouTube before that. Linked from the home page footer and from The Whole Picture page. |
| `/the-whole-picture/` | The Whole Picture, the film series: one line, the intro film, "Welcome to the Whole Picture", and the episodes, oldest first. Same film frame as `/neural-networks/`, so nothing loads from YouTube before a visitor presses play. Linked from the home page footer and from the Neural Networks x Psychology page. |
| `/privacy/` | Privacy notice. Linked from the footer and the form. |
| `/community-social-services/`, `/ai-readiness/`, `/ai-readiness/start/` | Retired 2 November 2026 on Abdel's word; 301 to `/reporting/` and the home page in `_redirects`. |
| `/brand/` | Logo system preview. Not linked from the site. |

## Demos

Each demo is a self-contained folder under `demos/` with its own markup, and most carry their own stylesheet and scripts. They do not share `main.js` or the site nav.

| Folder | Demo |
|---|---|
| `demos/bpss-ses/` | Diagnostic and intervention map |
| `demos/restaurant-ops/` | Restaurant operations board |
| `demos/community-hub-portal/` | Community hub portal |
| `demos/emr-portal/` | Staff portal over a clinical record |
| `demos/cswb-portal/` | Community safety and well-being portal (linked from the organizations and community pages, not listed on `/demos/`) |

## Navigation

Every site page (not the demos) carries the same four items: Organizations (`/reporting/`), Small business (`/#small-business`), About, Contact. Contact goes to the page's own contact section where it has one, and to `/#contact` elsewhere. Below 56rem the links sit in a `details` disclosure labelled "menu"; no script is needed for it.

## Stack

Plain HTML, CSS, and vanilla JavaScript. No framework, no build.

- `styles.css`: one sitewide stylesheet, tokens and themes included.
- `main.js`: progressive enhancement for the home, audience, sector, AI readiness, and demos index pages (nav state, hero figure, walkthroughs, contact form).
- `vendor/`: the scroll-motion kit used by `/ai-readiness/start/`.
- `media/`: self-hosted fonts and the captured frames for the walkthroughs on the community page.
- Forms post to the site itself; `functions/_middleware.js` emails each entry through Brevo: `contact` on the home page, the four service pages and the about page (a hidden `service` field names the page), `readiness-check` on the readiness check (the twelve answers, the score, the level, the gaps, an email and an unticked newsletter box), `ai-readiness-consult` on the landing page.

Design tokens, themes, and editing rules are in `design.md`.

## Run locally

Serve the folder from the repo root, because pages use root-relative paths:

```
npx serve .
```

## Deploy

Cloudflare Pages (project `alignmentandintegration`) deploys `main` on every push: build command `npm ci`, output the repo root. Other branches get their own preview address, marked noindex, where the forms have no settings and cannot send. Redirects are in `_redirects`, security headers in `_headers`; the old-domain redirect, the hidden source files and the forms are in `functions/_middleware.js`, and `/mcp` is `functions/mcp.js`. The form settings (`BREVO_API_KEY`, `FORM_TO`, `FORM_FROM`) are set on the project, never here. Custom domain: alignmentandintegration.com.
