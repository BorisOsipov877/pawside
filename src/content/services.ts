import groomingImage from "@/../public/img/grooming.jpg";
import boardingImage from "@/../public/img/boarding.jpg";
import daycareImage from "@/../public/img/daycare.jpg";

/**
 * Statically imported so next/image knows each file's real dimensions at build
 * time and can reserve the space before it loads.
 *
 * The `icon` field used to hold an emoji (✂️ 🏡 🎾). Icons are drawn now, so
 * the component picks one by `id` — content files stay free of markup.
 */
export const services = [
  {
    id: "grooming",
    title: "Grooming",
    body: "Full groom, bath and brush, nail trim, ear clean. Breed-specific cuts and a hand-dry finish for anxious dogs.",
    price: "from £38",
    image: groomingImage,
    alt: "A black pug in a knitted scarf against a yellow background",
  },
  {
    id: "boarding",
    title: "Boarding",
    body: "Overnight stays in a home setting, not a kennel block. Sofa access, two walks a day, photos every evening.",
    price: "from £42 / night",
    image: boardingImage,
    alt: "A Cavalier King Charles spaniel puppy resting its head on a blanket",
  },
  {
    id: "daycare",
    title: "Daycare",
    body: "Nine to five, supervised play in small groups matched by size and temperament. Nap room from one o’clock.",
    price: "from £26 / day",
    image: daycareImage,
    alt: "A corgi and a terrier running side by side along a dirt track",
  },
] as const;
