import Image from "next/image";
import heroImage from "@/../public/img/hero.jpg";

/**
 * The h1 used to be 36px against a 30px h2 — a ratio of 1.2 across the whole
 * page, so nothing led. It leads now, and the lead paragraph is held to a
 * readable measure instead of running the full column.
 */
export function Hero() {
  return (
    <section className="bg-surface">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 lg:py-24 flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
        <div className="w-full lg:flex-1">
          <h1 className="text-[2.75rem] sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-[-0.02em] mb-6 text-balance">
            Your dog leaves happier than they arrived.
          </h1>
          <p className="text-lg sm:text-xl text-ink-soft mb-8 leading-relaxed text-pretty max-w-[46ch]">
            Grooming, boarding and daycare on Willowmead Lane. Small salon, two
            groomers, no cages, and the same faces every visit.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#book"
              className="reactive press bg-door hover:bg-door-hover text-white font-bold px-8 py-4 rounded-full text-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-door"
            >
              Book a visit
            </a>
            {/* Was border-purple-200 on a near-white wash — about 1.4:1, so it
                did not read as a control at all. */}
            <a
              href="#services"
              className="reactive press border-2 border-door text-door hover:bg-door hover:text-white font-bold px-8 py-4 rounded-full text-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-door"
            >
              See services
            </a>
          </div>
        </div>

        <div className="w-full lg:w-[520px] lg:shrink-0">
          <Image
            src={heroImage}
            alt="A freshly groomed white Samoyed sitting against a pink backdrop"
            priority
            sizes="(min-width: 1024px) 520px, 100vw"
            className="rounded-3xl card-shadow w-full h-auto"
          />
        </div>
      </div>
    </section>
  );
}
