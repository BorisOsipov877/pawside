# Pawside — before and after

A pet grooming salon site, built twice. The first version is what a small
business owner gets out of an AI builder after a weekend: it looks finished,
and it isn't. The second is what happens when someone audits that honestly and
fixes it.

| | Live | Git |
| --- | --- | --- |
| Before | [pawside-before.vercel.app](https://pawside-before.vercel.app) | tag `phase-0-before` |
| After | [pawside-after.vercel.app](https://pawside-after.vercel.app) | `main` |

**Demo project — not a real business.** Every name, price, hour and quote is
invented.

---

## The numbers

Lighthouse, mobile, against both deployed sites. Full reports in
[`docs/images/`](images/).

| | Performance | Accessibility | Best practices | SEO |
| --- | --- | --- | --- | --- |
| Before | 56 | 75 | 100 | 91 |
| After | **91** | **100** | **100** | **100** |
| | +35 | +25 | — | +9 |

The category scores undersell it. The number that actually mattered:

| | Before | After |
| --- | --- | --- |
| Largest Contentful Paint | **28.9 s** | **3.4 s** |
| First Contentful Paint | 4.1 s | 1.4 s |
| Cumulative Layout Shift | 0.064 | **0** |
| Page weight | **10,290 KiB** | **525 KiB** |
| Document width at a 390px viewport | **1,101 px** | **390 px** |

Twenty-nine seconds is how long a phone visitor waited for the main photo of
the dog. That is the whole "before" in one measurement.

---

## Side by side

![Before and after at 390px](images/before-after-mobile.png)

At 390px the old header slid its navigation straight over the logo, so the
wordmark read "Pawsidervices", and 711px of every section sat off the right
edge of the screen. Note also the pulsing green "Only 3 spots left this week"
badge, which was a string literal.

![Before and after at 1440px](images/before-after-desktop.png)

On a desktop the old version looked fine. That is exactly why the owner never
knew anything was wrong.

---

## The audit, and what was done about each item

The audit was written cold, before any changes, in language an owner would
use. It is preserved verbatim in [`docs/audit.md`](audit.md).

### 1. "Your booking requests aren't being saved anywhere"

**Found:** submitting a test booking produced a cheerful success screen, **zero
network calls**, and nothing left after a refresh. The submit handler ended in
`// TODO: connect this to the database`.

**Done:** a server action validated with zod, inserting into a `bookings` table
in Postgres. It works before hydration and with JavaScript disabled.

**Proved:** a booking submitted through the live form returned reference
`PW-TCKAJX`. Re-inserting that same reference is refused with
`23505 duplicate key`, which is only possible if the row is really in the
table. Row level security lets the anon role `INSERT` and nothing else —
`SELECT` on `bookings` is refused with `42501`, and an attempt to insert a
booking pre-marked `status: confirmed` is refused by the policy's `WITH CHECK`.
That is why the booking reference is generated in the app: `INSERT … RETURNING`
would require a `SELECT` policy, and deliberately there isn't one.

### 2. "On a phone, the site is broken"

**Found:** a 1,101px document on a 390px screen — 711px of horizontal spill —
caused by a fixed 520px nav, a 560px hero column, a 560px stats strip,
`grid-cols-3` with no breakpoint, and a review row that never wrapped.

**Done:** mobile-first from 360px up.

**Proved:** zero horizontal overflow at 360, 768 and 1440, checked on every
build by `scripts/verify.mjs`.

### 3. "Several numbers are invented, and presented as if they're live"

**Found:** "★★★★★ 4.9 from 212 reviews", "Pulled from Google · 4.9 average ·
212 total", "Only 3 spots left this week" with a pulsing dot, "12 pups in
today", "1,840 grooms since 2021", "Updated 4 minutes ago". All string
literals. No data source existed anywhere in the project.

**Done:** quotes moved to a `testimonials` table the salon can edit without a
developer. The average and the count are computed from the rows that actually
came back — the live site says "4.8 average across 5 quotes customers have let
us publish", which states what the number is *and what it isn't*. Every claim
that couldn't be true was removed rather than restyled: no rating attributed to
a platform it never came from, no availability counter, no timestamp.

**Proved:** the deployed page contains all five database authors and zero
occurrences of "Pulled from Google".

### 4. "The photos are straight off a camera, and they're enormous"

**Found:** 10,290 KiB page. The hero was a 2.6 MB, 3200 × 4800 file rendered in
a 560px box. The 48px round reviewer avatars were 0.5–1.9 MB each.

**Done:** `next/image` throughout with real `sizes`, and the source files
resized to sane maximums — 11 MB of originals down to 1.3 MB.

**Proved:** 525 KiB total, LCP 28.9s → 3.4s, CLS 0.064 → 0. `verify.mjs` fails
the build if any image bypasses `next/image` or exceeds 2.2× its rendered box.

### 5. "If you can't use a mouse, you can't book"

**Found:** of 22 elements styled as clickable, **9 were `<div>`s with
`tabIndex: -1`** — both Book buttons, the submit button, the menu toggle, all
four FAQ questions and the newsletter Join. Focusable fields had
`outline: none`.

**Done:** every one is a real `<button>` or `<a>`, with `aria-expanded` on the
disclosures, Escape closing the menu, and a visible focus ring on every stop.

**Proved:** 0 clickable non-controls, all 32 visible controls tabbable, a
visible focus indicator on every one of 17 tab stops.

### 6. "The form accepts anything, and never says what went wrong"

**Found:** an empty submit produced the same celebration as a valid one.

**Done:** zod validation in the server action — which is the real gate, since
the action is reachable by POST without the form — mirrored by check
constraints in Postgres. Errors are per-field, in plain language, and what was
typed survives a rejection.

**Proved:** an empty submit returns 6 field errors and no success screen;
`notanemail` is caught and the name field keeps its value.

### 7. "The whole site is a single 556-line file that runs in the visitor's browser"

**Found:** one client component containing the header, the photos, the prices,
the FAQ text and the footer.

**Done:** a server page composing ten components, of which three ship
JavaScript — the header menu, the booking form, the FAQ disclosure.

### 8. The smaller items

Alt text on all nine images · labels tied to their fields · one `<main>`
landmark and a skip link · `next/font` instead of a render-blocking Google
Fonts `<link>` · real metadata, an icon, and an Open Graph image.

**Proved:** axe-core clean on WCAG 2.1 A/AA plus best-practice at all three
widths, and Lighthouse accessibility at 100.

---

## Then a design pass

Fixing the site made it work. It did not stop it looking generated. A separate
pass, run with the design brief and the functional work frozen, dealt with
that.

**The palette came from the copy.** The site said "we're the shopfront with the
green door, two doors down from the bakery" and then rendered itself in the
135° violet-to-indigo gradient that is the single most recognisable AI-builder
signature. Nothing about the business was purple. It is now door green on warm
paper, with one ochre accent.

Colour also stopped being decoration and became a system: tokens moved into
Tailwind's `@theme` so they generate real utilities. Before, four tokens sat in
`:root`, `var(--…)` appeared in **zero** components, and one of them was
declared and never used at all.

**Contrast was computed before the values were chosen**, not audited
afterwards:

| | Before | After |
| --- | --- | --- |
| Review stars | 1.78:1 | 5.46:1 |
| Form field borders | ~1.5:1 | 4.23:1 |
| Secondary CTA border | ~1.4:1 | 7.50:1 |
| CTA label | 4.35:1 on a gradient | 7.75:1 on a solid |

The star and CTA failures are worth a note for anyone running axe and calling
it done: axe returns *incomplete* rather than *violation* when the background
is a gradient, so it never adjudicated the buttons at all; and it skips
`aria-hidden` content, so it never saw the stars. Both were real failures that
an automated pass alone would have missed.

**Nothing on the page had responded to a cursor.** A repo-wide grep for
`hover:`, `transition`, `active:` and `animate-` returned one hit, and it was
the word "transition" inside a comment. Every control now has a hover and a
press. There is one authored moment: the FAQ answer unfurls rather than
snapping — the one piece of motion that says something about a business whose
offer is taking as long as the animal needs. All of it sits behind
`prefers-reduced-motion`.

**Emoji stopped standing in for an icon set.** 🐾 ✂️ 🏡 🎾 🎉 ☰ ✕ ★ — seven
visual languages, three of them dragging their own palettes onto the page, and
the footer paw rendered near-black on a near-black bar. They are drawn now, on
one 24px grid at one stroke weight, in `currentColor`. The party popper went
for a second reason: it said "done" directly above a paragraph explaining that
nothing is confirmed yet.

**The page got a lead.** The h1 was 36px against a 30px h2 — a ratio of 1.2
across the entire page, so nothing led and the most persuasive sentence on the
site sat in an identical box, two mobile screens deep. The h1 now opens at
44px, section padding varies by what a section is worth, and the reviews open
with one quote at display size. Which quote leads is the salon's decision: it
is the first row by `sort_order`, so they reorder rows rather than ask a
developer.

---

## What this took

An evening for the broken version, an audit, a fix pass, and a design pass.

## Known and deliberately left

The photography is still six images from five unrelated colour stories, and
`salon.jpg` is a beach used twice — including under "Come and see us", beside a
Bristol city-centre address. The FAQ is reachable by anchor but is not in the
nav. These are asset and information-architecture decisions rather than code,
and they are listed here rather than quietly fixed.
