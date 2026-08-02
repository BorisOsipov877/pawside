import Image from "next/image";
import heroImage from "@/../public/img/hero.jpg";

/**
 * Before: a fixed two-column flex row that could not stack, a 3200 × 4800
 * photo dropped in with a bare <img>, and a "Only 3 spots left this week"
 * badge with a pulsing dot that was hard-coded and never changed.
 */
export function Hero() {
  return (
    <section className="gradient-hero">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 lg:py-20 flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
        <div className="w-full lg:flex-1">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-balance">
            Your dog leaves happier than they arrived.
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 mb-8 leading-relaxed text-pretty">
            Grooming, boarding and daycare on Willowmead Lane. Small salon, two
            groomers, no cages, and the same faces every visit.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#book"
              className="gradient-btn text-white font-bold px-8 py-4 rounded-full text-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700"
            >
              Book a visit
            </a>
            <a
              href="#services"
              className="border-2 border-purple-200 font-bold px-8 py-4 rounded-full text-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700"
            >
              See services
            </a>
          </div>
        </div>

        <div className="w-full lg:w-[560px] lg:shrink-0">
          <Image
            src={heroImage}
            alt="A freshly groomed white Samoyed sitting against a pink backdrop"
            priority
            sizes="(min-width: 1024px) 560px, 100vw"
            className="rounded-3xl card-shadow w-full h-auto"
          />
        </div>
      </div>
    </section>
  );
}
