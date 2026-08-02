# Pawside

A pet grooming and boarding salon site, built twice on purpose.

**Demo project — not a real business.** The salon, the address, the phone
number and the customer quotes are all invented, and the disclaimer sits in the
footer of every page.

## What this is

The first version is what a small business owner gets out of an AI site builder
after a weekend: it looks finished, and it isn't. The second version is what
happens when someone audits that honestly and fixes it.

Both versions are deployed, and the git history keeps them apart:

| | Live | Git |
| --- | --- | --- |
| Before | [pawside-before.vercel.app](https://pawside-before.vercel.app) | tag `phase-0-before` |
| After | [pawside-after.vercel.app](https://pawside-after.vercel.app) | `main` |

The audit that connects them is in [docs/audit.md](docs/audit.md) — written
cold, in plain language, before anything was changed. The before/after with
numbers is in [docs/before-after.md](docs/before-after.md).

## Stack

| | |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS 4 |
| Data | Supabase (Postgres), row level security |
| Validation | zod, shared by the server action and the database constraints |
| Type | Nunito + Fraunces, self-hosted through `next/font` |

No component library, no animation library, no icon set.

## How the booking form works

The form posts to a server action, so it works before hydration and with
JavaScript disabled. The action validates with zod and inserts into
`public.bookings` using the anon role.

Row level security is doing real work here: anon may `INSERT` a booking with
`status = 'new'` and has no `SELECT` policy at all, so a booking cannot be read
back out with the publishable key — not by the person who submitted it, and not
by anyone probing the API. That is also why the booking reference is generated
in the app rather than by the database: `INSERT ... RETURNING` needs a `SELECT`
policy, and deliberately there isn't one.

Testimonials work the other way round: readable by anon when `is_published`,
never writable. The site counts the rows it actually got back rather than
printing an average someone typed in.

## Setup

```bash
npm install
cp .env.example .env.local     # then fill it in
```

Apply the migrations in `supabase/migrations/` in order, either with
`supabase db push` or by pasting each file into the SQL editor in the Supabase
dashboard.

```bash
npm run dev
```

## Verifying it

`scripts/verify.mjs` checks the site against the audit, at 360, 768 and 1440:
no horizontal overflow, every clickable thing a real control that Tab can reach
with a visible focus ring, every image through `next/image` and carrying alt
text, every field labelled, one `<main>`, one `<h1>`, and axe-core clean on
WCAG 2.1 A/AA plus best practice.

```bash
npm run build
PORT=3200 npm start &
CHROME_PATH="/path/to/chrome" npm run verify
```

Lighthouse is run separately:

```bash
npx lighthouse https://pawside-after.vercel.app \
  --only-categories=performance,accessibility,best-practices,seo
```
