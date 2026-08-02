# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary — pet owners booking a visit.** Dog and cat owners in Bristol looking
for grooming, boarding or daycare. Most arrive on a phone, often one-handed and
mid-errand, frequently from a "dog groomer near me" search. Their job is to work
out whether this salon suits their particular animal — the nervous rescue, the
dog that hates the dryer — and secure a slot without making a phone call.

**Secondary — prospective clients of the studio.** People evaluating a
"fix what the AI builder generated" service, who read this site as a work sample
next to the deliberately broken first version and the audit that connects them.

Confirmed priority: when the two conflict, the owner trying to book wins.

## Product Purpose

A one-page marketing and booking site for Pawside, a small grooming and boarding
salon on Willowmead Lane, Bristol. Success is a booking request that actually
reaches the salon. For the secondary audience, success is a site whose quality
is self-evident beside the version it replaced.

## Positioning

Pawside is small and says so. The things it claims a chain cannot: two groomers
who are both there every day and are the same faces every visit; boarding in a
home setting with sofa access rather than a kennel block; hand-drying for
anxious dogs and taking as long as that takes; play groups matched by size and
temperament. The offer is specificity about *your* animal, not capacity.

## Operating Context

- Single page, anchor-navigated: hero, salon facts, services, gallery,
  testimonials, booking, FAQ, contact.
- Booking is a **request**, not a confirmed slot. The salon confirms by text
  within the hour, and the site must never imply otherwise.
- The visitor is usually deciding on a phone before they ever see a desktop
  layout, if they ever do.
- Cat grooming happens Tuesdays and Thursdays only; cats are not boarded.
  Vaccination records are required for boarding and daycare, not grooming.
- Late arrivals are held fifteen minutes.

## Capabilities and Constraints

- Next.js 16 App Router, React 19, TypeScript, Tailwind 4, Supabase Postgres.
- Booking posts to a server action validated with zod and inserts into
  `public.bookings`. Row level security allows the anon role to INSERT and
  nothing else — there is deliberately no SELECT policy, which is why the
  booking reference is generated in the app rather than by the database.
- Testimonials are read from `public.testimonials` where `is_published`.
- The form works without JavaScript, reports errors per field, keeps what was
  typed, and only shows success once a row exists.
- Three components ship JavaScript: the header menu, the booking form, the FAQ
  disclosure. Everything else is a server component.
- **Frozen by the functional pass and not open to visual work:** the real
  `<button>` and `<a>` elements, keyboard reachability and focus indicators,
  form validation and error states, `next/image` usage, and the testimonials
  table. A visual change that would need any of these altered gets flagged, not
  made.
- Copy may be rewritten — headings, section introductions, button labels — but
  no new factual claim about the business may be introduced.
- Fixed content, not to be edited by design work: prices (£38 grooming,
  £42/night boarding, £26/day daycare), opening hours, the address
  18 Willowmead Lane, Bristol BS1 4XN, the phone number 0117 496 0184, and the
  testimonial rows in the database.

## Brand Commitments

- Name: **Pawside**.
- Voice, as specified by the owner of this project: warm, approachable, a little
  playful. Explicitly not corporate, not clinical, and not a generic
  "professional services" look.
- This is a **brand/marketing surface**, not product UI.
- The footer must always carry `Demo project — not a real business.`

## Evidence on Hand

- Five customer quotes in `public.testimonials`, seeded as demo content and
  editable by the salon without a developer. They are attributed to no review
  platform, and no future work may attribute them to one.
- Eight photographs in `public/img` — dogs and one salon-adjacent scene. No
  photograph of the actual premises, the groomers, or a named customer exists.
- `docs/audit.md`: the cold audit of the first version.
- **Absences that must not be filled by invention.** There is no real review
  score, no review count, no customer total, no "grooms since 2021" figure, no
  live availability, no mailing list, and no photographs of staff or customers.
  The first version fabricated a "4.9 from 212 reviews · pulled from Google"
  rating, a "3 spots left this week" counter and an "updated 4 minutes ago"
  timestamp; removing those was half the point of the rescue. Reintroducing any
  of them, in any styling, undoes it.

## Product Principles

1. **A request is not a confirmation.** Every state the booking flow shows must
   be true at the moment it is shown.
2. **The phone is the real screen.** Decisions that trade phone quality for
   desktop impact are the wrong way round.
3. **Specific beats impressive.** The dog that hates the dryer converts better
   than a superlative about quality.
4. **Nothing may look live that isn't.** Pulsing dots, counters and timestamps
   are claims, and this product has no data to back them.
5. **Small is the offer, not an apology.** Two groomers and no cages are the
   product, not a limitation to be dressed up.

## Accessibility & Inclusion

WCAG 2.1 AA is a hard constraint, confirmed by the owner of this project, and it
outranks any visual preference: axe-core must stay clean on WCAG 2.1 A/AA plus
best practice, and text and controls must not drop below AA contrast. A visual
direction that cannot meet it is replaced rather than granted an exception.
Anxious-animal owners and one-handed phone use are the operating norm, not an
edge case.
