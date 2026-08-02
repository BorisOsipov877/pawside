import { BookingForm } from "@/components/booking-form";

/** The heading and copy are static, so only the form itself ships to the
 *  browser. */
export function BookingSection() {
  return (
    <section id="book" className="py-16 lg:py-20 gradient-hero scroll-mt-20">
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
          Book a visit
        </h2>
        <p className="text-center text-gray-600 mb-10 text-pretty">
          Tell us about your pet and we’ll confirm by text within the hour.
        </p>
        <BookingForm />
      </div>
    </section>
  );
}
