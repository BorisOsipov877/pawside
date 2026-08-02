import { getSupabase, isSupabaseConfigured } from "@/lib/supabase";

/**
 * Quotes come from the `testimonials` table, which the salon can edit without
 * a developer. The two numbers under the heading are counted from the rows
 * that actually came back. No platform is credited, because none was involved.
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

/* Was text-yellow-500 on a lavender card — 1.78:1, so four stars and five
   stars were near-indistinguishable. Ochre on paper measures 5.46:1. */
function Stars({ rating }: { rating: number }) {
  return (
    <p className="text-ochre mb-3" aria-label={`${rating} out of 5`}>
      <span aria-hidden="true">{"★".repeat(rating).padEnd(5, "☆")}</span>
    </p>
  );
}

const monthYear = new Intl.DateTimeFormat("en-GB", {
  month: "long",
  year: "numeric",
});

export async function Reviews() {
  const testimonials = await getTestimonials();

  // If the database is unreachable, the section says so rather than falling
  // back to invented quotes.
  if (!testimonials || testimonials.length === 0) {
    return (
      <section id="reviews" className="py-16 lg:py-20 bg-canvas scroll-mt-20">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <div className="bg-surface rounded-3xl px-6 sm:px-10 py-12 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              What customers say
            </h2>
            <p className="text-ink-soft mb-6 text-pretty">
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

  return (
    <section id="reviews" className="py-16 lg:py-20 bg-canvas scroll-mt-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
          What customers say
        </h2>
        <p className="text-center text-ink-soft mb-12 lg:mb-14">
          {average.toFixed(1)} average across {testimonials.length} quote
          {testimonials.length === 1 ? "" : "s"} customers have let us publish.
        </p>

        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <li key={t.id} className="bg-surface rounded-3xl p-8">
              <figure>
                <Stars rating={t.rating} />
                <blockquote className="text-ink leading-relaxed text-pretty">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-4 font-bold">
                  {t.author}
                  {t.pet_name && (
                    <span className="font-normal text-ink-soft">
                      {" "}
                      — and {t.pet_name}
                    </span>
                  )}
                  <span className="block text-sm font-normal text-ink-soft">
                    {monthYear.format(new Date(t.said_on))}
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
