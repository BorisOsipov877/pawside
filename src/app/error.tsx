"use client";

import { useEffect } from "react";

/**
 * Before: nothing. Any thrown error took the whole page down to the framework's
 * default screen. This at least keeps the salon's phone number on screen, which
 * is the only thing a visitor actually needs when the site is broken.
 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[page] unhandled error", error);
  }, [error]);

  return (
    <section className="bg-surface">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 py-24 text-center">
        <h1 className="text-3xl sm:text-4xl font-bold mb-4">
          Something went wrong at our end
        </h1>
        <p className="text-lg text-ink-soft mb-8 text-pretty">
          Sorry — this page didn’t load properly. Nothing you did caused it. You
          can try again, or ring the salon on{" "}
          <a
            href="tel:+441174960184"
            className="reactive font-semibold text-door underline underline-offset-4 hover:text-door-deep rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-door"
          >
            0117 496 0184
          </a>{" "}
          and we’ll book you in over the phone.
        </p>
        <button
          type="button"
          onClick={reset}
          className="reactive press bg-door hover:bg-door-hover text-white font-bold px-8 py-4 rounded-full text-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-door"
        >
          Try again
        </button>
      </div>
    </section>
  );
}
