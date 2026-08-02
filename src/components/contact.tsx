import Image from "next/image";
import salonImage from "@/../public/img/salon.jpg";
import { site } from "@/content/site";

/** Before: a fixed 420px column beside a full-width image in a flex row that
 *  could not stack, and a phone number and email that were plain text. */
export function Contact() {
  return (
    <section id="contact" className="py-16 lg:py-20 bg-purple-50 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col lg:flex-row gap-10 lg:gap-16">
        <div className="w-full lg:w-[420px] lg:shrink-0">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Come and see us
          </h2>
          <p className="text-gray-600 mb-6 leading-relaxed text-pretty">
            We’re the shopfront with the green door, two doors down from the
            bakery. Parking on the street after nine.
          </p>

          <address className="not-italic space-y-3 font-semibold">
            <p>
              {site.address.street}, {site.address.city} {site.address.postcode}
            </p>
            <p>
              <a
                href={site.phoneHref}
                className="underline rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700"
              >
                {site.phone}
              </a>
            </p>
            <p>
              <a
                href={`mailto:${site.email}`}
                className="underline rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700"
              >
                {site.email}
              </a>
            </p>
          </address>

          <table className="mt-8 w-full text-gray-700">
            <caption className="sr-only">Opening hours</caption>
            <tbody>
              {site.hours.map((row) => (
                <tr key={row.days}>
                  <th scope="row" className="text-left font-normal py-1">
                    {row.days}
                  </th>
                  <td className="text-right font-semibold py-1">{row.opens}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="w-full lg:flex-1">
          <Image
            src={salonImage}
            alt="A border collie on a pebble beach near the salon"
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="rounded-3xl object-cover w-full h-64 sm:h-80 lg:h-[420px]"
          />
        </div>
      </div>
    </section>
  );
}
