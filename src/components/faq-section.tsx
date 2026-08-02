"use client";

import { useId, useState } from "react";
import { faq } from "@/content/faq";

/**
 * Before: each question was a <div onClick> — four controls the keyboard could
 * not reach, with no indication to a screen reader that they opened anything.
 */
export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);
  const uid = useId();

  return (
    <section className="py-16 lg:py-20 bg-white" aria-label="Questions we get">
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-10 lg:mb-12">
          Questions we get
        </h2>
        <ul>
          {faq.map((item, i) => {
            const open = openIndex === i;
            const panelId = `${uid}-panel-${i}`;
            const buttonId = `${uid}-button-${i}`;
            return (
              <li key={item.q} className="border-b border-gray-200">
                <h3>
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(open ? -1 : i)}
                    className="w-full flex items-center justify-between gap-4 text-left py-5 font-bold text-lg rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700"
                  >
                    {item.q}
                    <span aria-hidden="true" className="text-purple-500 shrink-0">
                      {open ? "−" : "+"}
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!open}
                >
                  <p className="text-gray-600 pb-5 leading-relaxed text-pretty">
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
