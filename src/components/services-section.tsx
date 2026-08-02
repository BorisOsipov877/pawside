import Image from "next/image";
import { services } from "@/content/services";
import { BallIcon, HouseIcon, ScissorsIcon } from "@/components/icons";

const icons = {
  grooming: ScissorsIcon,
  boarding: HouseIcon,
  daycare: BallIcon,
} as const;

export function ServicesSection() {
  return (
    <section id="services" className="py-16 lg:py-24 bg-canvas scroll-mt-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-3">
          What we do
        </h2>
        <p className="text-center text-ink-soft mb-10 lg:mb-14 max-w-[52ch] mx-auto text-pretty">
          Three things, done properly, by people who know your pet’s name.
        </p>

        <ul className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service) => {
            const Icon = icons[service.id];
            return (
              <li
                key={service.id}
                className="lift rounded-3xl overflow-hidden card-shadow bg-surface"
              >
                <Image
                  src={service.image}
                  alt={service.alt}
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="w-full h-56 object-cover"
                />
                <div className="p-7 lg:p-8">
                  <Icon className="w-7 h-7 text-door mb-3" />
                  <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                  <p className="text-ink-soft mb-5 leading-relaxed text-pretty">
                    {service.body}
                  </p>
                  <p className="font-extrabold text-lg text-door">
                    {service.price}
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
