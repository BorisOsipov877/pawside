import Image from "next/image";
import { services } from "@/content/services";

/** Before: `grid-cols-3` with no breakpoint, so three cards stayed side by
 *  side down to 360px, and three bare <img> tags with no alt text. */
export function ServicesSection() {
  return (
    <section id="services" className="py-16 lg:py-20 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
          What we do
        </h2>
        <p className="text-center text-gray-600 mb-12 lg:mb-14 text-lg text-pretty">
          Three things, done properly, by people who know your pet’s name.
        </p>

        <ul className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service) => (
            <li
              key={service.id}
              className="rounded-3xl overflow-hidden card-shadow bg-white"
            >
              <Image
                src={service.image}
                alt={service.alt}
                sizes="(min-width: 768px) 33vw, 100vw"
                className="w-full h-56 object-cover"
              />
              <div className="p-8">
                <div aria-hidden="true" className="text-3xl mb-3">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-5 leading-relaxed text-pretty">
                  {service.body}
                </p>
                <p className="font-extrabold text-xl">{service.price}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
