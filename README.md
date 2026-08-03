# Pawside

**A pet grooming salon site, built twice on purpose.** The first version is what
a small business owner actually gets out of an AI site builder after a weekend:
it looks finished, and it isn't — the booking form saves nothing, the layout
spills 711px off the side of a phone, and the five-star rating is a string
typed into the code. The second version is what happens when someone audits
that honestly and rebuilds it. Both are deployed, the audit is public, and the
git history keeps them apart so the before and after are a matter of record
rather than a claim.

![Lighthouse before and after: performance 56 to 91, accessibility 75 to 100, best practices held at 100, SEO 91 to 100. Largest Contentful Paint 28.9s to 3.4s, page weight 10.3 MB to 525 KB, document width on a 390px phone 1101px to 390px.](docs/before-after-card.png)

| | Live | Git |
| --- | --- | --- |
| **Before** | **[pawside-before.vercel.app](https://pawside-before.vercel.app)** | tag `phase-0-before` |
| **After** | **[pawside-after.vercel.app](https://pawside-after.vercel.app)** | `main` |

📄 **[The full before/after writeup](docs/before-after.md)** — every audit item
paired with what was done and the measurement that proves it.
📄 **[The audit itself](docs/audit.md)** — written cold, before any changes, in
the language an owner would use.

> **Demo project — not a real business.** Every name, price, hour, address and
> customer quote is invented, and the disclaimer sits in the footer of the site.

---

## Lighthouse, mobile, on both deployed versions

| | Performance | Accessibility | Best practices | SEO |
| --- | --- | --- | --- | --- |
| Before | 56 | 75 | 100 | 91 |
| After | **91** | **100** | **100** | **100** |

The category scores undersell it. The numbers that mattered:

| | Before | After |
| --- | --- | --- |
| Largest Contentful Paint | **28.9 s** | **3.4 s** |
| Page weight | 10,290 KiB | 525 KiB |
| Cumulative Layout Shift | 0.064 | 0 |
| Document width at a 390px viewport | 1,101 px | 390 px |

Twenty-nine seconds is how long a phone visitor waited for the main photograph.

Full reports: [before](docs/images/lighthouse-before.html) ·
[after](docs/images/lighthouse-after.html)

## Side by side

![The site at 390px, before and after](docs/images/before-after-mobile.png)

At 390px the old header slid its navigation over the logo, so the wordmark read
"Pawsidervices". On a desktop the old version looked fine — which is exactly why
the owner never knew anything was wrong.

---

## What was actually wrong, and what was done

Seven findings, in the order they mattered. The
[full writeup](docs/before-after.md) carries the evidence for each.

1. **Booking requests were not being saved anywhere.** A cheerful success
   screen, zero network calls, nothing after a refresh. Now a server action
   validated with zod, inserting into Postgres — proved end to end, with the
   row's existence demonstrated by a unique-constraint collision rather than
   an absence of errors.
2. **The site was broken on a phone.** A 1,101px document on a 390px screen.
   Now zero horizontal overflow at 360, 768 and 1440, checked on every build.
3. **Several numbers were invented and presented as live.** "4.9 from 212
   reviews · pulled from Google", a pulsing "3 spots left this week", "updated
   4 minutes ago". Quotes now come from a table the salon can edit; the average
   and count are computed from the rows that came back. Everything that could
   not be true was removed rather than restyled.
4. **The photographs were full-resolution camera files** — 10.3 MB of them.
   Now `next/image` throughout, with the sources resized.
5. **Nine controls could not be reached with a keyboard**, including both Book
   buttons and the submit button — all `<div>`s with a click handler. Now real
   elements, with a visible focus ring on every stop.
6. **The form accepted anything and never reported a failure.** Now validated
   server-side, with per-field messages and an honest error state.
7. **The whole site was one 556-line client component.** Now a server page
   composing ten components, three of which ship JavaScript.

Then a separate design pass, run with all of the above frozen, dealt with the
part that still looked generated: the 135° violet gradient that is the
clearest AI-builder signature there is, emoji standing in for an icon set, and
a page where the h1 was 36px against a 30px h2 so nothing led.

## Stack

| | |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS 4, tokens via `@theme` |
| Data | Supabase (Postgres), row level security |
| Validation | zod, mirrored by database check constraints |
| Type | Fraunces + Nunito, self-hosted through `next/font` |

No component library, no animation library, no icon set — the icons in
`src/components/icons.tsx` are drawn for this project.

### How the booking form works

The form posts to a server action, so it works before hydration and with
JavaScript disabled. Row level security does real work: the anon role may
`INSERT` a booking and has no `SELECT` policy at all, so a booking cannot be
read back with the publishable key — not by the person who submitted it, and
not by anyone probing the API. That is also why the booking reference is
generated in the app: `INSERT … RETURNING` would require a `SELECT` policy, and
deliberately there isn't one.

## Setup

```bash
npm install
cp .env.example .env.local     # then fill it in
```

Apply the migrations in `supabase/migrations/` in order, either with
`supabase db push` or by pasting each file into the Supabase SQL editor.

```bash
npm run dev
```

## Verifying it

`scripts/verify.mjs` checks the site against the audit at 360, 768 and 1440: no
horizontal overflow, every clickable thing a real control that Tab can reach
with a visible focus ring, every image through `next/image` and carrying alt
text, every field labelled, one `<main>`, one `<h1>`, and axe-core clean on
WCAG 2.1 A/AA plus best practice.

```bash
npm run build
PORT=3200 npm start &
CHROME_PATH="/path/to/chrome" npm run verify
```

## Repository map

| | |
| --- | --- |
| `docs/audit.md` | the cold audit, written before any change |
| `docs/before-after.md` | the full writeup, every item paired with its evidence |
| `.impeccable/critique/` | the design critique the visual pass was built from |
| `PRODUCT.md` | confirmed product truth — users, positioning, what must not be invented |
| `marketing/` | the source of the comparison card at the top of this file |
| `supabase/migrations/` | the two tables and their row level security policies |
