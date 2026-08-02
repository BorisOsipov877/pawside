import { BookingForm } from "@/components/booking-form";

/** The heading and copy are static, so only the form itself ships to the
 *  browser. */
export function BookingSection() {
  return (
    <section id="book" className="py-16 lg:py-24 bg-surface scroll-mt-20">
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-3">
          Book a visit
        </h2>
        <p className="text-center text-ink-soft mb-10 text-pretty max-w-[46ch] mx-auto">
          Tell us about your pet and we’ll confirm by text within the hour.
        </p>
        <BookingForm />
      </div>
    </section>
  );
}
