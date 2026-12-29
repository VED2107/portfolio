# Portfolio rebuild, November 2026

Built from `ved-chauhan/design-study/BUILD-PROMPT.md` and `STUDY.md`. The Recordverse (3D shop, walking, A/B sides, Quick View) is removed from the source tree and kept in git history, last at commit `a72f4b3` on `master`.

## Art direction

**Software, with the thinking left in.** A quiet, near-white shell (Geist, hairlines, one vermilion mark) so the real product captures carry the colour. Piet's grammar is followed: a small human detail, a large direct introduction, then very large work with two-line captions, an experiments strip, an editorial profile and a useful footer. The composition, copy and imagery are Ved's own.

What makes it Ved's rather than a copy:

- **Stages built only from real captures.** Each selected project is a composed stage: the product screenshot in a minimal window frame, plus a *loupe*, which is a tighter crop of the same capture so the proof can be read at a glance. Examples are AMR's 1,761-medicine library card and NOVA's title bar reporting what the engine decoded. Nothing is redrawn or mocked.
- **One diagnostic drawn, not invented.** Atlas's stage draws the import chain from the README's own sample run and labels it as such.
- **A personal mark.** A hand-weighted vermilion snowflake (SNOWBROS) pops out from behind the photo stack and closes the footer. It is original to this site; Piet's waving hand is not reused.
- **Engineering depth with limits.** Every case study ends with "Limits and open questions" and names the source of its numbers.

## Information architecture

| Route | Content |
|---|---|
| `/` | Intro and photo stack, 4 selected projects (AMR, NOVA, Atlas, STC), one paired row (Atelier, Accounic), quiet archive, working approach, experiments strip, footer |
| `/work/[slug]` | All 9 existing slugs kept. Identity, headline, summary, role/people/status cards, lead stage, section index, problem, product figures with lightbox, decisions, outcomes and their source, limits, next project |
| `/about` | Photo and statement, offset photo, story, one SNOWBROS experience entry, education and IEEE membership, recognition with photos, shipped timeline, availability |
| `/quick` | Permanent redirect to `/` |
| `/work`, `/profile` | Redirect to `/#work`, `/about` |
| `/resume`, `/cv` | The PDF, unchanged |

There is no `/play` page. Nine experiments fit the homepage strip.

## Asset inventory

| Asset | Size | Used for | Notes |
|---|---|---|---|
| `album/02-amr-letter-handed-over.webp` | 960×1280 | Front of photo stack, About lead | Real event photo. Two students; the alt text does not say which one is Ved |
| `album/01-research-conclave-2026-on-stage.webp` | 480×333 | Photo stack, About offset image | Low resolution, so it is capped at 480px wide |
| `album/03-arduino-edge-ai-bootcamp-bench.webp` | 480×320 | Photo stack, experiments strip | |
| `awards/research-conclave-2026-2.webp` | 1400×1050 | Recognition | Certificate and trophy |
| `awards/amr-letter-of-appreciation-2.webp` | 990×1400 | Recognition | |
| `awards/arduino-edge-ai-bootcamp-2.webp` | 652×480 | Recognition | |
| `work/amr-site.webp` | 1440×900 | AMR stage and loupe | |
| `work/nova-player.webp`, `nova-home.webp` | 960×600 | NOVA stage, title-bar loupe | Tears of Steel © Blender Foundation, CC BY 3.0, credited in the case study |
| `work/atlas-site.webp`, `atlas-report.webp` | 1440×900, 1240×2000 | Atlas stage, case figure | |
| `work/stc-home.webp`, `stc-scroll.webp` | 1440×900 | STC stage | Public pages only |
| `work/atelier*.webp` | 1920×1200 | Paired row, case figures | |
| `work/accounic-*.webp` | 1440×900 | Paired row, case figures | A counterparty's name is redacted in the original |
| `work/swiftdrop-site`, `vogue-*`, `lunora-home`, `snowbros-home` | 1440×900 | Archive, experiments | |

Deliberately **not** used:

- `pro.png`: its STC admin screenshot shows real students' names and phone numbers.
- `avatar.png`, `ref.png`, and the ChatGPT image: illustrations, not photographs.
- Every Piet screenshot: study material only.

## Content-evidence map

Every number on the site, and where it comes from. Each project page states its source in its Outcomes section.

| Claim | Where it appears | Source | Status |
|---|---|---|---|
| AMR: 7,044 docking jobs, 1,761 × 4 targets | AMR case, footer "Currently" | Repository, live overview, Oct 2026 | Shown as the **campaign size**, not as validated hits |
| AMR: 1,761 medicines checked against ClinicalTrials.gov | AMR case | Live overview | As reported |
| AMR: 0 results called a cure | AMR case | Interface rule in code | Negation; enforced in `content.test.ts` |
| NOVA: 55/55 samples, 100 ms seeking | NOVA case | NOVA test harness | Tested on one Windows 11 machine, as stated |
| Atlas: 23 rules, ~230 ms / ~34 ms, 340+ tests | Atlas case | Atlas README v0.4 | README's own runs |
| Accounic: 82×, 98 s → 1.2 s | Accounic case | Accounic README | One benchmark workspace |
| Atelier: 35 tables, 268 tests | Atelier case | CI and migrations, Aug 2026 | Repository is private |
| SwiftDrop: 232 → 314 MB/s | SwiftDrop case | Committed benchmark JSON | Loopback, as stated |
| STC: "100+ students, teachers and staff" | **Removed** | Unverified adoption figure | Restore only with a dated source |
| Availability line | Intro, footer, About | `NOW.updated` in `site.ts` (30 Oct 2026) | Date shown beside it |

## Motion system

All motion is CSS (transitions, keyframes, `linear()` easing) plus the View Transitions API. There is no animation library; `motion`, `three` and `@react-three/fiber` were removed.

| Token | Value | Use |
|---|---|---|
| `--ease-reveal` | `cubic-bezier(.22,1,.36,1)` | First paint, scroll reveal, incoming page |
| `--ease-ui` | `cubic-bezier(.2,.8,.2,1)` | Hover, arrows, theme, dialogs |
| `--ease-exit` | `cubic-bezier(.4,0,1,1)` | Outgoing page |
| `--spring` | `linear()` from stiffness 260, damping 26 | Photo stack only. 1.4% overshoot, settles by 600 ms |

| Element | Behaviour |
|---|---|
| First paint | Photo, headline lines, sub-line, actions and status rise 10px over 520 ms, 55 ms apart, finished by about 800 ms |
| Photo stack | Hover, or the real tap/keyboard button, fans the rear photos ±9–10° and 62–70px; the snowflake pops in |
| Project card | One-time 16px reveal near the viewport; image scales 1.012 and the arrow moves 4px on hover |
| Experiments | Native scroll, previous/next buttons, a 24 px/s linear drift on fine pointers only. Drift pauses on hover, focus, touch, wheel, a hidden tab and off-screen, and has a Pause/Play button. It turns around at the ends, so items are never duplicated |
| Dialogs | Native `<dialog>`; scale .98 → 1 over 210 ms; Escape closes; focus returns to the opener |
| Route change | Header stays put; the old page fades in 120 ms; the new one rises 8px over 320 ms |
| Theme | Colours settle together over 200 ms; the choice is restored before paint, so there is no flash |
| Reduced motion | Every transform, reveal, drift and view transition is off; content is never hidden |

## Verification

- `npm run lint`, `npx tsc --noEmit`, `npm run build`: clean.
- `npx vitest run`: content-integrity tests. Every project has a story, limits and a source; principle links resolve to real decision anchors; AMR is never presented as a treatment.
- `npx playwright test` (desktop 1440 and mobile 390, production build) covers:
  - structure and no overflow at 360/390/768/1024/1440;
  - redirects and the 404;
  - case-study chapters, and the lightbox and experiment dialogs with Escape and focus return;
  - drift stopping under reduced motion, and the pause button;
  - theme persistence before paint and the clipboard live region;
  - browser Back position and no-JavaScript rendering.

## Open items

- **Audio intro**: none. There is no real recording, so no audio control is shown.
- **Solo portrait**: there isn't one. The photo stack uses three real event photos. A single portrait would strengthen the About page.
- **Field metrics**: LCP, CLS and INP have only been checked in the local lab; there is no field data until deployment.
- **`pnpm-lock.yaml`**: stale after the dependency removal. The README names npm as the package manager. Delete or regenerate it before deploying, because some hosts prefer pnpm when that file exists.
- **Deployment**: not done; it needs separate authorization.

## Reference measurements (second pass, 19 Nov 2026)

Sampled live on piet.website at 1440×1000 with computed styles every 110 ms, then applied here.

| What | Measured on the reference | Applied |
|---|---|---|
| Type | Geist 500 everywhere; intro 52px, line-height 1.0, -0.03em; header 18px; section title 48px, -0.05em; mono labels 16px grey | Same metrics (`.t-intro`, header, `.t-h2`, `.exp-scroll`) |
| Feature image | 1377×1000 (nearly a full viewport), radius 8px, the product in a browser window floating on a blurred photograph | Stages at 1377/1000; window chrome with traffic lights and an address pill; 1 KB pre-blurred fields made from Ved's own photos (college lobby, his bench, the conclave hall) or the product's own frame |
| Paired images | 676×555 | Same ratio |
| First paint | Text rises 20px and fades over about 300 ms; the photo settles from 1.25× | `enter-y` and `enter-scale` on ease-out-quint (no overshoot) |
| Scroll entrance | Each project rises 60px and fades, 70% done by about 300 ms, settled by about 900 ms | `[data-reveal]`: 60px, 950 ms, `cubic-bezier(.16,1,.3,1)` |
| Photo hover | Variant swap: front photo +13% and -10°, rear photo +10°, hand waves in about 56° with overshoot, settled by about 400 ms | Front 1.12× and -8°, rears ±10–14° fanned, snowflake waves in on `--spring-wave` (15% overshoot) |
| Edge | 8 fixed bands across the bottom 150px, blur 0.156 → 20px doubling, 12.5% mask steps | Identical, disabled on touch and small screens |
| Experiments | Equal-width items, varied heights, mono "Scroll →" label at left, title inset; about 53 px/s drift | Same layout; 40 px/s, with pause rules and reduced-motion stop |
| Project hover | No transform | Kept a 1.012 image scale and a 4px arrow nudge as feedback |

## Third pass: Ved's own signatures (19 Nov 2026)

- **Photo stack opens About**, as on the reference, and the front photo morphs into the About lead photo (shared view transition). Photos are Ved's own (portrait, Dubai, dunes), re-encoded with all EXIF and GPS removed; originals are not in the repository.
- **About is a story**, Piet-like in structure (tall portrait, large statement, offset photo, narrative, photo pair), written only from verified facts in `site.ts` and `work.ts`.
- **Notes**: engineering annotations pinned to each stage (light glass card, neutral ringed marker, hairline leader). Shown on hover or focus, or everywhere with the header "Notes" switch (persisted, applied before paint). Desktop only.
- **Same input, same result**: a live FNV-1a demo beside the working principle; both runs always match.
- **Changelog footer** in place of a reading list.
- **Edge glass** now steps aside when the end of the page is on screen, so the last footer line is never blurred. Fixed a build issue where only `-webkit-backdrop-filter` survived compilation.
- **Restraint**: vermilion is limited to the snowflake mark, the sun and the copied check. No looping motion; buttons scale to 0.96 on press; hover effects only on fine pointers.

## Fourth pass: an identity of its own (20 Nov 2026)

Guided by the `top-design` (wondelai, `c526558`) and `design-motion-principles` (kylezantos, `4a9ca87`) skills, both reviewed before install (markdown only, no scripts). Their smooth-scroll recommendation conflicts with the brief's "native scrolling"; the brief wins.

- **Voice**: Instrument Serif italic, one word per display line (*matter*, *result*, *cetera*, *building*, *round*, *never*). Self-hosted through `next/font`.
- **Chapters**: 01 Selected work, 02 Method, 03 Lab, 04 Contact, as mono labels on a hairline that runs to the edge.
- **Hero**: lines rise from behind a mask (900 ms, expo out, 110 ms apart); the availability line moved to the footer and About; role and place became the softer second half of the sentence.

## Theme wave and dark palette (20 Nov 2026)

- **Theme wave** (requested by Ved, overriding the brief's "no circle wipe"): `document.startViewTransition` snapshots the page; the new theme is revealed through a radial mask that grows from the toggle's centre with a two-stop feathered edge, 1050 ms `cubic-bezier(0.65,0,0.35,1)`, radius animated as a registered `@property` length. Reduced motion or no API: instant switch with a 200 ms colour settle.
- **Button wave**: the same idea in miniature on real buttons only (`.icon-btn`, `.ctrl`, `.notes-toggle`, close): a soft ripple from the pointer, 720 ms, transform and opacity only, one delegated listener, never on keyboard, off with reduced motion.
- **Dark palette** measured from the reference: canvas `#0a0a0a`, text `#f5f5f5`, secondary `#a3a3a3`, tertiary `#7c7c7c`, panels `#141414`/`#1c1c1c`, lines `#262626`.

## Hero images (20 Nov 2026)

Ten finished hero images in `public/hero/`, generated by Ved in ChatGPT from `ved-chauhan/image-kit/PROMPT.md` with the real screenshots attached. Each was checked against its source before use (for example 20,258 / 1,761 / 1,019 / 39,548 on AMR, ₹807.30 on Atelier, "Version 1.1.0" on SwiftDrop, "hardware decoding" on NOVA). They replace the hand-built window compositions and the blurred `public/stage` fields, now also give SwiftDrop and Vinny's Vogue case-study heroes, and front Lunora and SNOWBROS in the experiments strip. Notes were re-pinned to the new images.

## December 2026: the open seal

This pass supersedes the stages, photo stack, snowflake, scroll reveals and `public/hero/` images described above.

- **Idea.** Ved's mark (an open ring and one vermilion point) is used as an instrument. In the intro it is a focus ring over four photographs. In Method it becomes a seal drawn from a name. On Atlas it is the import graph of this site. Vermilion marks the point, focus and current place, and nothing else.
- **Motion.** The page moves like a camera: focus pulls and an aperture that opens on scroll through `animation-timeline: view()`. There is no scroll hijacking, no loader and no auto-moving strip. Reduced motion removes all of it.
- **Covers.** `scripts/capture-work.mjs` captures the live products and `scripts/compose-covers.py` crops them. Nothing is redrawn. Replaced images are in `brand/archive/2026-11/`.
- **Logos.** `public/logo/` holds each product's own logo. Generated seals are only for visitors and for repositories without a logo.
- **Recognition.** A dark section led by the trophy photograph, with certificates that open full size.
- **Résumé.** `public/Ved_Chauhan_RESUME.pdf` is built from `Ved_Chauhan_Resume_Dec2026.html` in Ved's résumé folder. The previous PDF is in `brand/archive/2026-11/resume/`.

## 25 December 2026: through the lens

- **The opening.** The first screen holds while the ring widens around you and becomes a wall of real captures ("Here is the work."). Every part runs its own transform or opacity on the same stretch of `scroll(root)`; `Opening.tsx` only measures where the lens sits. This holds the page for about one screen, but native scrolling is untouched. Reduced motion and browsers without scroll timelines get the plain intro.
- **Rooms.** Each project stands in its product's own colour, on the homepage and at the top of its case study. This replaces the pale gaps between covers.
- **Glass.** The eight-band bottom edge is back (0.156 to 20px, doubling), now on phones too, and the header is translucent. The fade at the end of the page is on the bands, because an animated opacity on their parent stops `backdrop-filter` from seeing the page. Reduced transparency and higher contrast turn both off.
- **Weight.** The lens keeps the grab offset, carries a flick, and settles on a spring (Apple's projection; damping 0.8 after a throw, 1.0 otherwise).
- **Scenes.** Each section arrives the way its subject works: AMR's room rises as a capsule, scrolling seeks NOVA's film, Atlas's graph draws itself, STC's room climbs in as steps with a ball, SwiftDrop's files cross the room, the gold "1st" fills the screen before taking its place, and the seal turns like a dial. The footer is the mark's red point grown to the size of the page, the opposite of the opening. Vermilion is therefore now also the closing room. Case studies end in the next project's room.
- **About.** The portrait fills the first screen's right side. The red point then turns out to be the sun over the dunes and opens into the whole photograph (`object-position` pins the sun to the clip's centre at any aspect ratio). Beside the story, the second photograph rises over the first as a sheet. Experience is four cards, one of them the mark as a 24-hour clock for Patan: the point is the sun, noon is at the top, and the card takes the colour of the sky at that hour.
- **Each thing once.** The homepage no longer lists every project again after showing them: the two without a room get cards, and the complete list is on About, in order. Recognition is only on the homepage. About no longer repeats the product summaries or the principle. The serif italic is kept for the two first screens, the gold "1st", the 404 and the closing question.
- **Cards.** One card: `--r-card` corners (continuous where `corner-shape` exists), `--pad-card` inside, 20px between. Used by covers, side builds, the two extra projects, certificates and About. Phone covers still run edge to edge.
- **Images.** `scripts/build-images.mjs` writes every size into `public/i` (git-ignored) before `build` and `dev`, and `image-loader.ts` points at them. Next's optimizer reads local images through the visitor's socket, so leaving mid-load could hang that size for everyone until a restart.
- **Small moments.** Covers settle back as they arrive, light crosses the gold "1st", the point in the header goes once round its ring as the page is read, and the name comes into focus at the end.
- **Motion.** `--spring` and `--spring-soft` are sampled springs (damping 0.76 for what answers a hand, 1.0 for what is large). Headlines rise word by word (`Words.tsx`), and the principle lights up as it is read. Cards lean towards the pointer and catch the light (`CardLight.tsx`, mouse only). Dialogs grow out of what was pressed and return to it (`open-from.ts`). Changing page has depth: the old page steps back from where it stood and the next comes up in front. The clock winds to the present, side builds stand up as they are dealt, and shipped names rise out of their own line. Reduced motion turns all of it off.
- **Opening About.** The ring rolls into place around Ved, the point settles in its gap, and you pass through it into the photograph; "round" turns once. The clip and the ring share every keyframe, so the ring is always the edge of the opening. When the lens is on screen as you leave the homepage, its round photograph grows into the portrait instead (`data-from-lens`).
- **Smoothness.** Measured with the processor slowed four times. The opening used to run on one inherited number, which restyled every descendant on every frame; separate animations halved its cost. Each band of the bottom glass is only as tall as the slice it shows, because a browser blurs the whole box whatever the mask hides. NOVA's light is blurred small and enlarged. Scroll-driven blurs stay at 12px or less.

## 30 December 2026: names at the size of the room

- **Names.** `RoomName.tsx` sets a project's name to the exact width of its room. On the homepage it rises from behind its cover; it opens each case study and the room of the next project. The first screen does the same with the greeting. Each name has its own width of Archivo, chosen so that short and long names stand at the same height; the stretch and the width at 1em are stored there, so a new project needs two numbers. The lens takes the room that is left and never covers the greeting.
- **Case studies.** The sidebar is gone, so captures can use the whole width. The index floats at the foot of the screen and the red point travels to the chapter being read (`Toc.tsx`). Decisions stand in the project's own colour beside a dial: the ring of the mark, with a stop per decision (`Dial.tsx`). Outcomes are set as large as the page allows.
- **About.** In the shipped list, the point of the row under the pointer opens until the row stands in that project's colour.
- **404.** The point that rolled away can be picked up, thrown and put back; a button does the same from the keyboard (`Lost.tsx`).
- **Section openings** share one size, `.t-big`.
- **Type.** Archivo (variable width and weight) for everything large, Geist for reading. The italic serif is left only inside the seal, and the mono only in code.
- **The lens is glass.** `lens-glass.ts` refracts the photographs in WebGL: a dome, colour fringes, a rim that reflects, and a real disc blur while focus is racked. It draws only when something moves. Without WebGL the photographs are shown as before.
- **Page changes** open through the ring of the mark from the point that was pressed. Going back is a short fade, because the scroll position returns with it.
- **Covers** lie back and stand up as they are reached.
- **The first screen** is a greeting, one sentence, two links and the lens. A shadow, the glass and its ring, and the point sit at three heights and tilt towards the pointer.
- **One movement per section, and nothing that repaints.** Removed: the blurred lower edge, the blurred header, names changing width on scroll, the stairs and beads between rooms, the graph drawing itself, and the entrances of cards, rows and results. A project's name appears once, above its cover; the link below it is the headline.
