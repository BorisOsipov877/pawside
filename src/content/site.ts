/**
 * Facts about the (fictional) salon, in one place instead of scattered through
 * the markup. Nothing here pretends to be live data.
 */

export const site = {
  name: "Pawside",
  tagline: "Pet grooming, boarding and daycare",
  phone: "0117 496 0184",
  phoneHref: "tel:+441174960184",
  email: "hello@pawside.example",
  address: {
    street: "18 Willowmead Lane",
    city: "Bristol",
    postcode: "BS1 4XN",
  },
  hours: [
    { days: "Monday – Friday", opens: "8:00 – 18:00" },
    { days: "Saturday", opens: "9:00 – 16:00" },
    { days: "Sunday", opens: "Boarding pickup only" },
  ],
} as const;

/**
 * The old version of this strip carried "12 pups in today", "3 slots left" and
 * "Updated 4 minutes ago", with a pulsing dot next to them. None of it came
 * from anywhere. These are things about the salon that are simply true and do
 * not change by the hour, so nothing has to pretend to be live.
 */
export const salonFacts = [
  { value: "2", label: "groomers, both here every day" },
  { value: "6", label: "days a week, closed Sundays" },
  { value: "2021", label: "opened on Willowmead Lane" },
] as const;

export const nav = [
  { href: "#services", label: "Services" },
  { href: "#gallery", label: "Gallery" },
  { href: "#reviews", label: "Reviews" },
  { href: "#contact", label: "Contact" },
] as const;
