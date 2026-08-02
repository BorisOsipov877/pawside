import { Hero } from "@/components/hero";
import { SalonFacts } from "@/components/salon-facts";
import { ServicesSection } from "@/components/services-section";
import { Gallery } from "@/components/gallery";
import { Reviews } from "@/components/reviews";
import { BookingSection } from "@/components/booking-section";
import { FaqSection } from "@/components/faq-section";
import { Contact } from "@/components/contact";

/**
 * Before: one 556-line client component. Now a server component that composes
 * eight sections, of which exactly three ship JavaScript — the header menu,
 * the booking form and the FAQ disclosure.
 *
 * Revalidated every minute so an edit to the testimonials table shows up on the
 * site without a redeploy.
 */
export const revalidate = 60;

export default function Home() {
  return (
    <>
      <Hero />
      <SalonFacts />
      <ServicesSection />
      <Gallery />
      <Reviews />
      <BookingSection />
      <FaqSection />
      <Contact />
    </>
  );
}
