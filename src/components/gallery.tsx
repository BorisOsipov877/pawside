import Image from "next/image";
import reviewOne from "@/../public/img/review-1.jpg";
import reviewTwo from "@/../public/img/review-2.jpg";
import salon from "@/../public/img/salon.jpg";
import reviewThree from "@/../public/img/review-3.jpg";

/** Before: four `w-1/4` images in a flex row that never wrapped, each one a
 *  full-resolution file with no alt text. */
const photos = [
  { src: reviewOne, alt: "A beagle sitting on a woodland path, mid-pant" },
  { src: reviewTwo, alt: "A French bulldog in a yellow jumper, looking back over its shoulder" },
  { src: salon, alt: "A border collie on a pebble beach with the sea behind it" },
  { src: reviewThree, alt: "A golden retriever puppy holding a toothbrush in its mouth" },
];

export function Gallery() {
  return (
    <section id="gallery" className="py-16 lg:py-20 bg-purple-50 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 lg:mb-14">
          Fresh out of the salon
        </h2>
        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {photos.map((photo) => (
            <li key={photo.alt}>
              <Image
                src={photo.src}
                alt={photo.alt}
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="w-full h-52 sm:h-72 object-cover rounded-2xl"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
