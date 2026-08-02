import { nav, site } from "@/content/site";
import { PawMark } from "@/components/icons";

/**
 * Before: this held a newsletter box with a <div> "Join" button that threw
 * whatever you typed away — the same problem as the booking form, one section
 * further down. There is no mailing list behind this site, so rather than fake
 * one, the footer now points at the two ways to reach the salon that do work.
 */
export function SiteFooter() {
  return (
    <footer className="bg-night text-canvas py-12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
        <p className="flex items-center gap-2.5">
          {/* The emoji paw rendered near-black on this bar and was invisible. */}
          <PawMark className="w-6 h-6 text-canvas" />
          <span className="text-xl font-extrabold">{site.name}</span>
        </p>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-8 gap-y-1 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="reactive inline-flex items-center min-h-11 rounded hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-canvas"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <p className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
          <a
            href={site.phoneHref}
            className="reactive inline-flex items-center min-h-11 underline underline-offset-4 rounded hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-canvas"
          >
            {site.phone}
          </a>
          <a
            href={`mailto:${site.email}`}
            className="reactive inline-flex items-center min-h-11 underline underline-offset-4 rounded hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-canvas"
          >
            {site.email}
          </a>
        </p>
      </div>

      <p className="max-w-7xl mx-auto px-5 sm:px-8 mt-6 pt-6 border-t border-canvas/30 text-sm text-canvas/80">
        Demo project — not a real business.
      </p>
    </footer>
  );
}
