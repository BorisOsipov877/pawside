import { getSupabase, isSupabaseConfigured } from "@/lib/supabase";

/**
 * Before: three quotes typed into the page under the line "Pulled from Google ·
 * 4.9 average · 212 total", with a pulsing green dot next to the heading. None
 * of that was true — no data source existed, and nothing had come from Google.
 *
 * Now the quotes come from the `testimonials` table, which the salon can edit
 * without a developer, and the two numbers under the heading are counted from
 * the rows that actually came back. No platform is credited, because none was
 * involved.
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

function Stars({ rating }: { rating: number }) {
  return (
    <p className="text-yellow-500 mb-3" aria-label={`${rating} out of 5`}>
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
      <section id="reviews" className="py-16 lg:py-20 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            What customers say
          </h2>
          <p className="text-gray-600">
            Our customer quotes aren’t loading at the moment. Ring the salon on{" "}
            <a
              href="tel:+441174960184"
              className="font-semibold underline rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700"
            >
              0117 496 0184
            </a>{" "}
            and we’ll happily put you in touch with a regular.
          </p>
        </div>
      </section>
    );
  }

  const average =
    testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length;

  return (
    <section id="reviews" className="py-16 lg:py-20 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
          What customers say
        </h2>
        <p className="text-center text-gray-600 mb-12 lg:mb-14">
          {average.toFixed(1)} average across {testimonials.length} quote
          {testimonials.length === 1 ? "" : "s"} customers have let us publish.
        </p>

        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <li key={t.id} className="bg-purple-50 rounded-3xl p-8">
              <figure>
                <Stars rating={t.rating} />
                <blockquote className="text-gray-700 leading-relaxed text-pretty">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-4 font-bold">
                  {t.author}
                  {t.pet_name && (
                    <span className="font-normal text-gray-600">
                      {" "}
                      — and {t.pet_name}
                    </span>
                  )}
                  <span className="block text-sm font-normal text-gray-600">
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
