"use client";

import { useEffect, useId, useState } from "react";
import { nav, site } from "@/content/site";

/**
 * The only part of the header that needs the browser is the narrow-screen
 * menu, so this is the one client component up here.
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
    <header className="sticky top-0 z-50 bg-canvas/95 backdrop-blur border-b border-rule/70">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex items-center justify-between gap-4">
        <a
          href="#top"
          className="reactive flex items-center gap-2 rounded-lg hover:text-door focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-door"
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
                  className="reactive font-semibold whitespace-nowrap rounded-lg hover:text-door focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-door"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#book"
            className="reactive press bg-door hover:bg-door-hover text-white font-bold px-5 sm:px-6 py-3 rounded-full whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-door"
          >
            Book now
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls={menuId}
            className="reactive md:hidden text-2xl leading-none px-3 py-2 -mr-1 rounded-lg hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-door"
          >
            <span aria-hidden="true">{menuOpen ? "✕" : "☰"}</span>
            <span className="sr-only">
              {menuOpen ? "Close menu" : "Open menu"}
            </span>
          </button>
        </nav>
      </div>

      {menuOpen && (
        <div id={menuId} className="md:hidden border-t border-rule/70">
          <ul className="px-5 sm:px-8 py-4 flex flex-col gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="reactive block py-2 font-semibold rounded-lg hover:text-door focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-door"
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
