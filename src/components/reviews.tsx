import { getSupabase, isSupabaseConfigured } from "@/lib/supabase";
import { StarIcon } from "@/components/icons";

/**
 * Quotes come from the `testimonials` table, which the salon can edit without
 * a developer. The two numbers under the heading are counted from the rows
 * that actually came back. No platform is credited, because none was involved.
 *
 * The first row by `sort_order` is set at display size and spans the grid.
 * Every quote used to sit in an identical box, which meant the most persuasive
 * sentence on the site — a nervous rescue whose first groom took ninety
 * minutes because they let her set the pace — was styled to be skipped. Which
 * quote leads is the salon's decision, made by reordering rows, not ours.
 */

type Testimonial = {
  id: string;
  author: string;
  pet_name: string | null;
  quote: string;
  rating: number;
  said_on: string;
};

async function getTestimonials(): Promise<Testimonial[] | null> {
  if (!isSupabaseConfigured()) return null;
  try {
    const { data, error } = await getSupabase()
      .from("testimonials")
      .select("id, author, pet_name, quote, rating, said_on")
      .eq("is_published", true)
      .order("sort_order", { ascending: true })
      .limit(6);

    if (error) {
      console.error("[testimonials] read failed", error);
      return null;
    }
    return data as Testimonial[];
  } catch (cause) {
    console.error("[testimonials] unexpected failure", cause);
    return null;
  }
}

/* Was ★/☆ in one colour at 1.78:1, so four stars looked like five. Now a
   drawn star at 5.46:1, and unearned stars differ by shape, not just tone. */
function Stars({
  rating,
  size,
  align = "",
}: {
  rating: number;
  size: string;
  align?: string;
}) {
  return (
    <p
      role="img"
      className={`text-ochre mb-3 flex gap-1 ${align}`}
      aria-label={`${rating} out of 5`}
    >
      {[1, 2, 3, 4, 5].map((n) => (
        <StarIcon key={n} filled={n <= rating} className={size} />
      ))}
    </p>
  );
}

const monthYear = new Intl.DateTimeFormat("en-GB", {
  month: "long",
  year: "numeric",
});

function Attribution({ t, className }: { t: Testimonial; className?: string }) {
  return (
    <figcaption className={className}>
      <span className="font-bold">{t.author}</span>
      {t.pet_name && (
        <span className="text-ink-soft"> — and {t.pet_name}</span>
      )}
      <span className="block text-sm text-ink-soft">
        {monthYear.format(new Date(t.said_on))}
      </span>
    </figcaption>
  );
}

export async function Reviews() {
  const testimonials = await getTestimonials();

  if (!testimonials || testimonials.length === 0) {
    return (
      <section id="reviews" className="py-16 lg:py-24 bg-canvas scroll-mt-20">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <div className="bg-surface rounded-3xl px-6 sm:px-10 py-12 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold mb-3">
              What customers say
            </h2>
            <p className="text-ink-soft mb-6 text-pretty max-w-[46ch] mx-auto">
              Our customer quotes aren’t loading at the moment. Ring the salon
              and we’ll happily put you in touch with a regular.
            </p>
            <a
              href="tel:+441174960184"
              className="reactive press inline-block bg-door hover:bg-door-hover text-white font-bold px-6 py-3 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-door"
            >
              0117 496 0184
            </a>
          </div>
        </div>
      </section>
    );
  }

  const average =
    testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length;
  const [lead, ...rest] = testimonials;

  return (
    <section id="reviews" className="py-16 lg:py-24 bg-canvas scroll-mt-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-3">
          What customers say
        </h2>
        <p className="text-center text-ink-soft mb-10 lg:mb-14">
          {average.toFixed(1)} average across {testimonials.length} quote
          {testimonials.length === 1 ? "" : "s"} customers have let us publish.
        </p>

        <figure className="max-w-[34ch] sm:max-w-[46ch] mx-auto text-center mb-12 lg:mb-16">
          <Stars rating={lead.rating} size="w-6 h-6" align="justify-center" />
          <blockquote className="font-display text-2xl sm:text-3xl lg:text-4xl leading-[1.25] text-balance">
            “{lead.quote}”
          </blockquote>
          <Attribution t={lead} className="mt-5" />
        </figure>

        {rest.length > 0 && (
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {rest.map((t) => (
              <li key={t.id} className="bg-surface rounded-3xl p-7">
                <figure>
                  <Stars rating={t.rating} size="w-4 h-4" />
                  <blockquote className="text-ink leading-relaxed text-pretty">
                    {t.quote}
                  </blockquote>
                  <Attribution t={t} className="mt-4" />
                </figure>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
