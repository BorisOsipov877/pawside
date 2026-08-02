# Pawside — site audit

Written cold, from the deployed site at `pawside-before.vercel.app`, before
any changes were made. Everything below was reproduced in a real browser, not
inferred from reading the code — the evidence line under each item is what was
actually measured.

Plain language on purpose. This is the version you'd hand the owner.

---

## 1. Your booking requests aren't being saved anywhere

This is the big one. The form looks like it works — you fill it in, press
**Request this slot**, and you get a cheerful "You're booked in!" screen. But
nothing leaves the browser. There's no database behind it, no email, no
notification. The request exists for about as long as the tab stays open.

Every person who has "booked" with you since this site went up believes they
have an appointment. Nobody at the salon has ever seen a single one of them.

> **Evidence:** submitted a test booking (Boris Test / Rex / full groom).
> The success screen appeared. Network calls made: **zero**. Refreshed the
> page — the booking was gone. In the code, the submit handler ends with a
> `// TODO: connect this to the database`.

---

## 2. On a phone, the site is broken

Not "a bit tight" — broken. The page is **1100 pixels wide on a 360-pixel
phone screen**, so roughly two thirds of every section sits off the right edge.
You have to drag the page sideways to read it. In the header, the navigation
slides straight over the top of your own logo, so the word "Pawside" reads as
"Pawsidervices".

The three service cards, the stats strip and the reviews all sit in rows that
were built for a desktop and never told what to do on a narrow screen.

Most people who search "dog groomer near me" are doing it on a phone, standing
somewhere, one-handed. That's the visitor this site is worst for.

> **Evidence:** at a 360px viewport the document is 1100px wide — 740px of
> horizontal spill. Desktop at 1440px has no overflow at all, which is why the
> problem is easy to miss if you only ever look at your own laptop.

---

## 3. Several numbers on the page are invented, and presented as if they're live

Scattered through the site:

- "Only 3 spots left this week" — with a pulsing green dot next to it
- "12 pups in today"
- "1,840 grooms since 2021"
- "★★★★★ 4.9 from 212 reviews"
- "Pulled from Google · 4.9 average · 212 total"
- "Updated 4 minutes ago"
- Three named reviews from Sarah M., Tom & Priya, and Dan R.

None of these come from anywhere. They're typed into the page, and they will
say exactly the same thing next February. The green dot and "updated 4 minutes
ago" are doing active work to suggest otherwise.

Two separate problems. The practical one: you can't change any of it without a
developer, so it will drift further from the truth every week. The serious one:
a review score and count attributed to Google, when it didn't come from Google,
is a claim you don't want to be making in public.

> **Evidence:** all of the above are string literals in `page.tsx`. No data
> source of any kind exists in the project.

---

## 4. The photos are straight off a camera, and they're enormous

The page weighs **10.3 MB**. Almost all of that is images. The hero photo of
the white dog is a 2.6 MB file, 3200 × 4800 pixels — being displayed in a box
about 560 pixels wide. The visitor's phone downloads the whole thing and throws
away 97% of it.

The three little round reviewer photos, 48 pixels across on screen, are between
0.5 MB and 1.9 MB each.

What this costs you: on a phone on mobile data, the main photo takes about
**19 seconds** to appear. Most people don't wait that long, and they don't tell
you they left.

> **Evidence:** Largest Contentful Paint 19.1s, total page weight 10,290 KiB,
> and Lighthouse offers 9,811 KiB of savings on image delivery alone.

---

## 5. If you can't use a mouse, you can't book

Nine things on the page are styled to look like buttons — both **Book** buttons,
the **Request this slot** submit button, the ☰ menu icon, all four FAQ
questions, and the newsletter **Join** button. None of them are actually
buttons. They're decorative boxes with a click handler bolted on.

The practical result: you cannot reach any of them with the Tab key. Someone
using a keyboard, a screen reader, voice control, or a switch — or anyone whose
trackpad has just died — can browse your whole site and has no way to book.
The form fields you *can* reach don't show any highlight when they're focused,
so even then there's no way to tell where you are.

This is also the category of thing that turns into an accessibility complaint.

> **Evidence:** of 22 elements styled as clickable, **9 are `<div>`s with
> `tabIndex` of -1** — unreachable by keyboard, and invisible to screen readers
> as controls. Every focusable field has `outline: none`.

---

## 6. The form accepts anything, and never tells anyone when something's wrong

Press submit with every field empty and you get the same "You're booked in!"
celebration. Type `notanemail` in the email box — same thing. Book a groom for
last Tuesday — same thing.

There's also no path for bad news. If the connection drops, or the salon is
full, or the server is down, the site has no way to say so. It only knows how
to say yes.

> **Evidence:** no validation of any kind in the submit handler, and no error
> state anywhere in the codebase.

---

## 7. The whole site is a single 556-line file that runs in the visitor's browser

Everything — the header, the photos, the prices, the FAQ text, the footer — is
one component, marked to run in the browser. Almost none of it needs to.

You don't see this one directly, but you pay for it twice: the visitor
downloads and runs code for the entire page when most of it is just words on a
wall, and any future change means editing one long file where the booking form
and the opening hours live three lines apart. That's how small edits turn into
"the site's gone weird" phone calls.

---

## 8. Smaller things, worth doing while we're in there

- **No image has a description.** Screen readers announce eight unlabelled
  images; Google image search sees nothing. (8 of 8 missing.)
- **Form labels aren't connected to their fields.** They look connected — they
  aren't, which means tapping a label doesn't focus its box, and screen readers
  read the form as a row of anonymous inputs.
- **The page has no main landmark**, so "skip to content" does nothing.
- **Some grey text fails contrast** against its background — the "from 212
  reviews" line and the timestamps are the worst offenders.
- **Fonts are loaded from Google in a way that blocks the page from painting**
  — about 0.74s of the visitor staring at nothing.
- **No favicon, no social preview image, no useful page description.** Paste
  the link into WhatsApp and it looks like a broken link.

---

## Where the site scores today

Lighthouse, mobile, against the deployed site:

| | Performance | Accessibility | Best practices | SEO |
| --- | --- | --- | --- | --- |
| Before | **55** | **75** | 100 | 91 |

The single worst number isn't in that table: **Largest Contentful Paint of
19.1 seconds.** That's how long a phone visitor waits for the main photo.

---

## What I'd do, in priority order

1. Make the booking form actually save bookings, and tell the truth when it
   can't.
2. Fix the phone layout — this is where most of your visitors are.
3. Make every button a real button, reachable by keyboard.
4. Resize and serve the photos properly.
5. Move the reviews and the "spots left" number into something you can edit,
   or remove the parts that claim to be live and aren't.
6. Validate the form, and give real error messages.
7. Split the code up so the next change is a small change.
