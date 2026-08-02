import { z } from "zod";

/**
 * One definition of what a valid booking is, used by the server action to
 * validate and by the form to label its fields. The database repeats these
 * rules as check constraints — belt and braces, because the action is reachable
 * by POST without going through the form.
 */

export const SERVICES = [
  { value: "full-groom", label: "Full groom" },
  { value: "bath-and-brush", label: "Bath and brush" },
  { value: "boarding", label: "Boarding" },
  { value: "daycare", label: "Daycare" },
] as const;

export const PET_TYPES = [
  { value: "dog", label: "Dog" },
  { value: "cat", label: "Cat" },
] as const;

/** Salon hours, as the earliest and latest a slot can start. */
const OPENS_AT = "08:00";
const CLOSES_AT = "17:30";

/** Today, in the salon's local date, as YYYY-MM-DD. */
export function todayISO(): string {
  return new Date().toLocaleDateString("en-CA", { timeZone: "Europe/London" });
}

/** The furthest ahead we take a booking: six months. */
export function lastBookableISO(): string {
  const d = new Date();
  d.setMonth(d.getMonth() + 6);
  return d.toLocaleDateString("en-CA", { timeZone: "Europe/London" });
}

export const bookingSchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Please tell us your name.")
    .max(80, "That name is longer than we can store."),

  email: z
    .string()
    .trim()
    .min(1, "We need an email to confirm the appointment.")
    .pipe(z.email("That doesn’t look like an email address.")),

  phone: z
    .string()
    .trim()
    .min(7, "We need a phone number — we confirm by text.")
    .max(30, "That number is longer than we can store.")
    .regex(/^[0-9+()\s-]+$/, "A phone number should only contain digits."),

  pet_name: z
    .string()
    .trim()
    .min(1, "What is your pet called?")
    .max(40, "That name is longer than we can store."),

  pet_type: z.enum(
    PET_TYPES.map((p) => p.value),
    "Please choose dog or cat.",
  ),

  service: z.enum(
    SERVICES.map((s) => s.value),
    "Please choose a service.",
  ),

  preferred_date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a date.")
    .refine((d) => d >= todayISO(), "That date has already passed.")
    .refine(
      (d) => d <= lastBookableISO(),
      "We only take bookings six months ahead.",
    ),

  preferred_time: z
    .string()
    .regex(/^\d{2}:\d{2}$/, "Please choose a time.")
    .refine(
      (t) => t >= OPENS_AT && t <= CLOSES_AT,
      `We open at ${OPENS_AT} and the last slot starts at ${CLOSES_AT}.`,
    ),

  notes: z
    .string()
    .trim()
    .max(1000, "Please keep this under 1000 characters.")
    .optional()
    .transform((v) => (v === "" ? undefined : v)),
});

export type Booking = z.infer<typeof bookingSchema>;

/** What the server action hands back to the form. */
export type BookingState =
  | { status: "idle" }
  | {
      status: "invalid";
      /** Field name → first message for that field. */
      fieldErrors: Record<string, string>;
      /** What the visitor typed, so the form can put it back. */
      values: Record<string, string>;
    }
  | {
      status: "failed";
      message: string;
      values: Record<string, string>;
    }
  | { status: "saved"; reference: string };

export const initialBookingState: BookingState = { status: "idle" };
