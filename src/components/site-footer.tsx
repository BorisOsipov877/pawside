import { nav, site } from "@/content/site";

/**
 * Before: this held a newsletter box with a <div> "Join" button that threw
 * whatever you typed away — the same problem as the booking form, one section
 * further down. There is no mailing list behind this site, so rather than fake
 * one, the footer now points at the two ways to reach the salon that do work.
 */
export function SiteFooter() {
  return (
    <footer className="bg-[#241c3b] text-white py-12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
        <p className="flex items-center gap-2">
          <span aria-hidden="true" className="text-2xl">
            🐾
          </span>
          <span className="text-xl font-extrabold">{site.name}</span>
        </p>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <p className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <a
            href={site.phoneHref}
            className="underline rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            {site.phone}
          </a>
          <a
            href={`mailto:${site.email}`}
            className="underline rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            {site.email}
          </a>
        </p>
      </div>

      <p className="max-w-7xl mx-auto px-5 sm:px-8 mt-8 pt-6 border-t border-white/20 text-sm text-white/70">
        Demo project — not a real business.
      </p>
    </footer>
  );
}
