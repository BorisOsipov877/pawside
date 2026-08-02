import { Fragment } from "react";
import { salonFacts } from "@/content/site";

export function SalonFacts() {
  return (
    <section className="py-8 lg:py-10 bg-canvas" aria-label="About the salon">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <ul className="w-full max-w-[560px] mx-auto bg-surface rounded-3xl px-6 sm:px-10 py-6 flex flex-col sm:flex-row items-center sm:justify-between gap-5 sm:gap-4">
          {salonFacts.map((fact, i) => (
            <Fragment key={fact.label}>
              {i > 0 && (
                <li aria-hidden="true" className="hidden sm:block h-10 w-px bg-rule" />
              )}
              <li className="text-center">
                <span className="block text-2xl font-extrabold text-door">
                  {fact.value}
                </span>
                <span className="block text-sm text-ink-soft max-w-[18ch] mx-auto">
                  {fact.label}
                </span>
              </li>
            </Fragment>
          ))}
        </ul>
      </div>
    </section>
  );
}
