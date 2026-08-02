import Image from "next/image";
import reviewOne from "@/../public/img/review-1.jpg";
import reviewTwo from "@/../public/img/review-2.jpg";
import salon from "@/../public/img/salon.jpg";
import reviewThree from "@/../public/img/review-3.jpg";

const photos = [
  { src: reviewOne, alt: "A beagle sitting on a woodland path, mid-pant" },
  { src: reviewTwo, alt: "A French bulldog in a yellow jumper, looking back over its shoulder" },
  { src: salon, alt: "A border collie on a pebble beach with the sea behind it" },
  { src: reviewThree, alt: "A golden retriever puppy holding a toothbrush in its mouth" },
];

/**
 * Deliberately the quietest section on the page. It used to take 644px of a
 * 390px screen — 1.6 full screens of decoration sitting directly in front of
 * the ask — at exactly the same weight as the sections that persuade.
 */
export function Gallery() {
  return (
    <section id="gallery" className="py-10 lg:py-14 bg-surface scroll-mt-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <h2 className="text-lg font-bold text-ink-soft text-center mb-6">
          Fresh out of the salon
        </h2>
        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {photos.map((photo) => (
            <li key={photo.alt}>
              <Image
                src={photo.src}
                alt={photo.alt}
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="w-full h-36 sm:h-52 object-cover rounded-2xl"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
