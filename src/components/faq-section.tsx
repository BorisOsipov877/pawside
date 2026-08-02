"use client";

import { useId, useState } from "react";
import { faq } from "@/content/faq";
import { MinusIcon, PlusIcon } from "@/components/icons";

/**
 * The authored moment on this page. The answer unfurls rather than snapping
 * into place — the one piece of motion that says something about a business
 * whose offer is taking as long as the animal needs. The `hidden` attribute
 * still does the semantic work; the transition rides on it via allow-discrete,
 * so the disclosure logic is untouched.
 */
export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);
  const uid = useId();

  return (
    <section
      id="faq"
      className="py-14 lg:py-20 bg-canvas scroll-mt-20"
      aria-label="Questions we get"
    >
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 lg:mb-10">
          Questions we get
        </h2>
        <ul>
          {faq.map((item, i) => {
            const open = openIndex === i;
            const panelId = `${uid}-panel-${i}`;
            const buttonId = `${uid}-button-${i}`;
            return (
              <li key={item.q} className="border-b border-rule/70">
                <h3>
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(open ? -1 : i)}
                    className="reactive w-full flex items-center justify-between gap-4 text-left py-5 font-bold text-lg rounded-lg hover:text-door focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-door"
                  >
                    {item.q}
                    {open ? (
                      <MinusIcon className="w-5 h-5 text-door shrink-0" />
                    ) : (
                      <PlusIcon className="w-5 h-5 text-door shrink-0" />
                    )}
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!open}
                  className="unfurl"
                >
                  <p className="text-ink-soft pb-5 leading-relaxed text-pretty max-w-[68ch]">
                    {item.a}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
