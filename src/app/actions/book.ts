"use server";

import { z } from "zod";
import { bookingSchema, type BookingState } from "@/lib/booking";
import { getSupabase } from "@/lib/supabase";

/** Fields we echo back so a rejected form doesn't lose what was typed. */
const ECHOED = [
  "customer_name",
  "email",
  "phone",
  "pet_name",
  "pet_type",
  "service",
  "preferred_date",
  "preferred_time",
  "notes",
] as const;

function readValues(formData: FormData): Record<string, string> {
  return Object.fromEntries(
    ECHOED.map((name) => [name, String(formData.get(name) ?? "")]),
  );
}

/**
 * Short code the visitor can quote on the phone. Generated here rather than in
 * the database: anon has no SELECT policy on bookings, so an INSERT that tries
 * to read a generated column back out would be refused.
 * No I, O, 0 or 1 — these get read aloud.
 */
function newReference(): string {
  const alphabet = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  const code = Array.from(bytes, (b) => alphabet[b % alphabet.length]).join("");
  return `PW-${code}`;
}

export async function requestBooking(
  _prev: BookingState,
  formData: FormData,
): Promise<BookingState> {
  const values = readValues(formData);

  // This action is reachable by POST without going through the form, so the
  // validation here is the real gate — not the browser's.
  const parsed = bookingSchema.safeParse(values);
  if (!parsed.success) {
    const flat = z.flattenError(parsed.error);
    const fieldErrors = Object.fromEntries(
      Object.entries(flat.fieldErrors).flatMap(([field, messages]) =>
        messages?.length ? [[field, messages[0]]] : [],
      ),
    );
    return { status: "invalid", fieldErrors, values };
  }

  const reference = newReference();

  try {
    const supabase = getSupabase();
    // No .select() — reading the row back needs a SELECT policy anon does not
    // have. An error-free insert is the confirmation.
    const { error } = await supabase
      .from("bookings")
      .insert({ ...parsed.data, reference, status: "new" });

    if (error) {
      console.error("[booking] insert failed", error);
      return {
        status: "failed",
        message:
          "We couldn’t save that just now. Please try again, or call the " +
          "salon on 0117 496 0184 and we’ll book you in by phone.",
        values,
      };
    }

    return { status: "saved", reference };
  } catch (cause) {
    console.error("[booking] unexpected failure", cause);
    return {
      status: "failed",
      message:
        "Something went wrong at our end and your request was not saved. " +
        "Please call the salon on 0117 496 0184 and we’ll book you in.",
      values,
    };
  }
}
