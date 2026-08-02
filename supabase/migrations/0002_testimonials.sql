-- Testimonials shown on the site.
--
-- These used to be typed into the page, alongside an invented "4.9 from 212
-- reviews · pulled from Google" line. They now live here so the salon can edit,
-- add or unpublish one without a developer, and so the count shown on the site
-- is a count of actual rows rather than a number someone made up.
--
-- The rows seeded below are demo content for a demo business. They are not
-- attributed to any review platform, and the site does not claim they are.

create table public.testimonials (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),

  author text not null check (char_length(trim(author)) between 2 and 80),
  pet_name text check (char_length(trim(pet_name)) <= 40),
  quote text not null check (char_length(trim(quote)) between 10 and 600),
  rating smallint not null check (rating between 1 and 5),

  -- The salon's own record of when the customer said it.
  said_on date not null,

  is_published boolean not null default true,
  sort_order integer not null default 0
);

comment on table public.testimonials is
  'Customer quotes shown on the site. Readable by anon when published.';

create index testimonials_display_idx
  on public.testimonials (is_published, sort_order, said_on desc);

alter table public.testimonials enable row level security;

grant select on table public.testimonials to anon;
revoke insert, update, delete on table public.testimonials from anon;

-- Published rows are public. Unpublished ones are invisible to the site, which
-- gives the salon a draft state.
create policy "anyone can read published testimonials"
  on public.testimonials
  for select
  to anon
  using (is_published);

insert into public.testimonials (author, pet_name, quote, rating, said_on, sort_order)
values
  (
    'Sarah M.',
    'Bella',
    'Bella came back softer than she has ever been, and — more to the point — she walked in on her own this time. That never happens.',
    5,
    '2026-07-24',
    1
  ),
  (
    'Tom & Priya',
    'Alfie',
    'Boarded Alfie for nine nights. Photo every evening, and he came home tired rather than wired. We have stopped looking elsewhere.',
    5,
    '2026-07-21',
    2
  ),
  (
    'Dan R.',
    'Milo',
    'They spotted a hot spot under Milo''s collar before we did and told us to get it looked at. Booked the vet the same afternoon.',
    5,
    '2026-07-16',
    3
  ),
  (
    'Ines F.',
    'Nutmeg',
    'Nutmeg is a nervous rescue and the first groom took them an hour and a half because they let her set the pace. Worth every penny.',
    5,
    '2026-07-09',
    4
  ),
  (
    'Kwame A.',
    'Ziggy',
    'Daycare twice a week since March. Ziggy now pulls towards the door instead of away from it, which tells me everything.',
    4,
    '2026-06-30',
    5
  );
