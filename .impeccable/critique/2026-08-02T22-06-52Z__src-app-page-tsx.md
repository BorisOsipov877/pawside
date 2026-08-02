---
target: the Pawside homepage
total_score: 21
max_score: 40
na_heuristics: 
p0_count: 2
p1_count: 3
timestamp: 2026-08-02T22-06-52Z
slug: src-app-page-tsx
---
Method: dual-agent (A: design review · B: detector + browser evidence). Surface mode: Persuade. Reviewed at 390px (primary) and 1440px against the local production build.

## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 2 | No hover or active state anywhere, so no control acknowledges being touched; sticky nav never shows where you are across 10.5 mobile screens |
| 2 | Match System / Real World | 3 | "Fresh out of the salon" over four dogs photographed nowhere near a salon; "Come and see us" over a beach, above a Bristol BS1 address |
| 3 | User Control and Freedom | 2 | Success state permanently replaces the form — a two-dog household must reload to make a second request |
| 4 | Consistency and Standards | 2 | Five incompatible icon systems (colour emoji, text glyphs, unicode stars, an unused SVG mark); FAQ is the only content section with no `id` |
| 5 | Error Prevention | 2 | Accepts Cat + Boarding, a combination the salon does not offer; accepts Sundays and 21:00, bouncing only after a round trip |
| 6 | Recognition Rather Than Recall | 1 | Prices, hours, species rules and vaccination requirements must be carried into the form from three sections up to 4200px away |
| 7 | Flexibility and Efficiency | 2 | Booking form starts at screen 6.8 of 10.5 on mobile; phone number first appears at 7900px and is never more than an inline text link |
| 8 | Aesthetic and Minimalist Design | 2 | 1330px of mobile scroll (hero photo + gallery) carries no decision-relevant information; six photographs bring five clashing colour stories |
| 9 | Error Recovery | 3 | Per-field, inline, human, values preserved — but the summary is a bare tally with no links and no focus move |
| 10 | Help and Documentation | 2 | FAQ sits after the form it explains, has no `id`, is absent from the nav, and cannot be linked to |
| **Total** | | **21/40** | **Acceptable — significant improvements needed** |

## Design Specificity Verdict

**Swappable, comprehensively.** Change the wordmark, three emoji and six photographs and this page sells a dental practice, a barber or a physio clinic with no structural or stylistic edits. The damning part: the copy is specific and the design is not. Someone wrote "the shopfront with the green door, two doors down from the bakery" and the visual layer poured it into the same container everything else gets.

Named elements and why each reads as generic:

- `linear-gradient(135deg, #7c5cff, #5b3fd6)` on all four CTAs — the single most recognisable AI-builder signature. Nothing about this business is purple.
- `linear-gradient(135deg, #f3efff, #fff, #e6fbf7)` on hero and booking — the default friendly-SaaS wash, doing the work of a brand it does not have.
- Purple by inheritance, not decision: `purple-50` grounds four sections, `purple-100/200/500/700` throughout, `--accent: #14b8a6` declared and used nowhere.
- Emoji as the icon system: 🐾 ✂️ 🏡 🎾 🎉 ☰ ✕ ★ — seven visual languages, three importing their own palettes. `src/app/icon.svg` already holds a properly drawn paw, used only as the favicon; in the dark footer the emoji renders near-black on `#241c3b`.
- Uniform `rounded-3xl` + `card-shadow` on services, reviews, facts, form and both photos — one radius, one shadow, no discrimination.
- Every section `py-16 lg:py-20` with a centred h2; mobile h1 36px against h2 30px, a ratio of 1.2 across the whole page.
- Zero interaction layer: a repo-wide grep for `hover:`, `transition`, `active:`, `duration-`, `animate-` returns exactly one hit, and it is the word "transition" inside a CSS comment.

**Deterministic scan.** `detect.mjs` on `src/components src/app`: 2 findings, 1 rule, both false positives — `broken-image` matched the literal string `<img>` inside JSDoc comments describing the old code; every image ships through `next/image`. In-page detector at both viewports: 8 findings mobile / 9 desktop. `low-contrast` ×3 on the gradient CTAs (real, 4.35:1), `cramped-padding` ×3 on the FAQ (false positive — the rule measures the button's border box, the glyphs sit 24px clear), `overused-font` ×1 on Fraunces (real match, but Fraunces is one of the few authored decisions here), `em-dash-overuse` ×1 (real count, but 7 of 8 come from seeded database rows, not authored prose), `line-length` ×1 desktop-only at 88 chars — understated, since three of four FAQ panels were `hidden` and never measured.

## Priority Issues

**[P0] The purple gradient is the generated-page signature, and the palette carries nothing from this business.** Six photographs in pink, mustard, cobalt, sepia and sea-blue sit on a lavender ground with no grading, so the site never reads as one physical place. It also actively damages the secondary audience, whose whole purpose is judging this rebuild against the version it replaced. Fix: build the palette from the green door the copy already owns, kill both 135° gradients, grade the photography into one warm range. → `colorize`

**[P0] Nothing responds to touch or cursor.** All four CTAs, four nav links, four FAQ rows, four gallery tiles and every card are inert. The FAQ opens by toggling `hidden` — a hard snap. Care and patience are the entire proposition; an interface that never acknowledges being touched is the opposite of that promise. Fix: one 150ms token on hover/active, a press-down on CTAs, a height/opacity transition on the FAQ panel, gated behind `prefers-reduced-motion`. → `animate`

**[P1] The booking form is nine unstructured fields at screen 6.8, with no reassurance at the moment of commitment.** "We'll confirm by text within the hour" sits ~1000px above the submit button; by the time a thumb reaches it the screen holds nine boxes and a gradient and nothing else. The notes field — the mechanism for "he's frightened of the dryer" — is labelled "Anything we should know?" with no hint or example. Fix: three labelled fieldsets, a real prompt on notes, constraints inline where the choice is made, restate the request/confirmation distinction directly above the button, add a call-instead tap target. → `layout` + `clarify`

**[P1] Every section weighs the same, so the best content is invisible.** Ines F.'s quote — "Nutmeg is a nervous rescue and the first groom took them an hour and a half because they let her set the pace" — is the product thesis in a customer's voice, and it is quote 4 of 5 in an identical box, two mobile screens deep. Fix: open the type scale, pull one testimonial out as a display-size quote before the form, compress the rest, cut or fold the gallery. → `typeset` + `bolder`

**[P1] The atom layer is placeholders, and two resting-state borders fail AA.** Emoji standing in for an icon set; 🎉 celebrating a request that the copy beneath explicitly says is not yet a booking. All nine field borders are `border-gray-300` on white (~1.5:1) and "See services" is `border-purple-200` on the near-white hero (~1.4:1) — SC 1.4.11 wants 3:1 for control boundaries. Review stars are ~1.8:1, so four stars and five stars look alike. Fix: promote `icon.svg` into the wordmark, draw or drop the service icons, replace 🎉 with a calm mark, take borders to at least `gray-500`, darken the stars. → `polish` + `harden`

## Persona Red Flags

**Jordan (first-timer):** three CTAs for two destinations above the fold, one of them at 1.4:1 so it may not read as a control; all three service cards end at a price with no button; "Bath and brush" is bookable in the dropdown but priced nowhere; the 🎉 tells Jordan it's booked while the paragraph says it isn't.

**Casey (one-handed, mid-errand):** 8840px on a 390px screen; form at 5770px; phone number first at ~7900px and never a button; the hamburger — the only nav affordance on screen — contains no "Book" and no "Call".

**Riley (stress tester):** Cat + Boarding accepted silently; Sunday 19:00 accepted then bounced; "Fresh out of the salon" over a woodland path and a studio backdrop; `public/img/salon.jpg` is a beach and is used twice; with JS off the FAQ and menu go inert with no fallback.

**Priya (owner of a nervous rescue — project-specific):** the first image is a confetti party photo when her only question is whether the place is quiet; "hand-dry finish for anxious dogs" is the last clause of a four-line paragraph in gray-600; the answer that would settle it sits 1345px *below* the form; the customer who is her is quote 4 of 5; the boarding card's photo is cropped at the dog's eyes.

## Minor Observations

FAQ has no `id` and no `scroll-mt-20` while every nav-targeted section has both, so its heading is clipped by the 81px sticky header. The reviews grid is `lg:grid-cols-3` against 5 rows, leaving an empty third cell. The hero photo is 2:3 portrait, rendering 560×840 at 1440 and pushing the h1 down with ~360px of dead space above it. The salon-facts strip is `max-w-[560px]` inside `max-w-7xl`, floating as an island. `--accent` is a dead token. The gallery tiles look clickable and are not. The date input renders in the OS locale despite `lang="en-GB"`. The reviews fallback collapses the section from ~1692px to ~200px, breaking the page's vertical rhythm.

## Questions to Consider

1. The copy says "the shopfront with the green door." Why is the site purple?
2. There is no photograph of the premises, the groomers, or a customer. What does this page look like when it *admits* that, rather than filling the hole with four stock dogs?
3. What happens if Ines F.'s sentence goes above the fold and the confetti Samoyed goes away entirely?
4. If the page kept only three of its eight sections, which three?
5. Where on this page does "small" currently feel like a benefit rather than an absence?
