import { Fragment } from "react";
import { salonFacts } from "@/content/site";

/**
 * Before: "12 pups in today", "1,840 grooms since 2021", "3 slots left" with a
 * pulsing green dot, and "Updated 4 minutes ago" underneath. None of it came
 * from a data source. The strip is still here; the false liveness is not.
 */
export function SalonFacts() {
  return (
    <section className="py-12 bg-white" aria-label="About the salon">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <ul className="w-full max-w-[560px] mx-auto bg-purple-50 rounded-3xl px-6 sm:px-10 py-6 flex flex-col sm:flex-row items-center sm:justify-between gap-5 sm:gap-4">
          {salonFacts.map((fact, i) => (
            <Fragment key={fact.label}>
              {i > 0 && (
                <li
                  aria-hidden="true"
                  className="hidden sm:block h-10 w-px bg-purple-200"
                />
              )}
              <li className="text-center">
                <span className="block text-3xl font-extrabold">
                  {fact.value}
                </span>
                <span className="block text-sm text-gray-600 max-w-[18ch] mx-auto">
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
