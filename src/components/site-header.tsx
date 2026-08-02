"use client";

import { useEffect, useId, useState } from "react";
import { nav, site } from "@/content/site";

/**
 * The only part of the header that needs the browser is the narrow-screen
 * menu, so this is the one client component up here.
 *
 * Before: the menu toggle and the "Book now" call to action were <div>s with
 * onClick — invisible to the keyboard, and the whole nav sat in a fixed 520px
 * box that slid over the logo below about 900px wide.
 */
export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();

  // Escape closes the menu, which is what a keyboard user will try first.
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-purple-100">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex items-center justify-between gap-4">
        <a
          href="#top"
          className="flex items-center gap-2 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-700"
        >
          <span aria-hidden="true" className="text-3xl">
            🐾
          </span>
          <span className="text-2xl font-extrabold tracking-tight">
            {site.name}
          </span>
        </a>

        <nav aria-label="Main" className="flex items-center gap-6 lg:gap-8">
          <ul className="hidden md:flex items-center gap-6 lg:gap-8">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="font-semibold whitespace-nowrap rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-700"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#book"
            className="gradient-btn text-white font-bold px-5 sm:px-6 py-3 rounded-full whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700"
          >
            Book now
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls={menuId}
            className="md:hidden text-2xl leading-none px-2 py-1 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700"
          >
            <span aria-hidden="true">{menuOpen ? "✕" : "☰"}</span>
            <span className="sr-only">
              {menuOpen ? "Close menu" : "Open menu"}
            </span>
          </button>
        </nav>
      </div>

      {menuOpen && (
        <div id={menuId} className="md:hidden border-t border-purple-100">
          <ul className="px-5 sm:px-8 py-4 flex flex-col gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-2 font-semibold rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
