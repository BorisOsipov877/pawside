"use client";

import { useActionState, useId } from "react";
import { requestBooking } from "@/app/actions/book";
import {
  PET_TYPES,
  SERVICES,
  initialBookingState,
  lastBookableISO,
  todayISO,
  type BookingState,
} from "@/lib/booking";

/**
 * Before: nine useState hooks, a submit handler ending in
 * `// TODO: connect this to the database`, a <div onClick> instead of a submit
 * button, and a success screen that appeared no matter what — including for an
 * entirely empty form. Nothing was ever sent anywhere.
 *
 * Now the form posts to a server action that validates with zod and inserts
 * into Supabase. It works without JavaScript, it says what is wrong per field,
 * and it only celebrates once a row has actually been written.
 */

const fieldClass =
  "reactive w-full bg-canvas border border-rule rounded-xl px-4 py-3 hover:border-door focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-door aria-[invalid=true]:border-alarm aria-[invalid=true]:border-2";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-sm font-semibold text-alarm">
      {message}
    </p>
  );
}

function errorsOf(state: BookingState): Record<string, string> {
  return state.status === "invalid" ? state.fieldErrors : {};
}

function valuesOf(state: BookingState): Record<string, string> {
  return state.status === "invalid" || state.status === "failed"
    ? state.values
    : {};
}

export function BookingForm() {
  const [state, formAction, pending] = useActionState(
    requestBooking,
    initialBookingState,
  );
  const uid = useId();
  const errors = errorsOf(state);
  const values = valuesOf(state);

  const fieldId = (name: string) => `${uid}-${name}`;
  const errorId = (name: string) => `${uid}-${name}-error`;
  const describedBy = (name: string) =>
    errors[name] ? errorId(name) : undefined;
  const invalid = (name: string) => (errors[name] ? true : undefined);

  if (state.status === "saved") {
    return (
      <div className="bg-canvas rounded-3xl card-shadow p-8 sm:p-10">
        <div className="text-center py-6 sm:py-10" role="status">
          <p aria-hidden="true" className="text-5xl mb-4">
            🎉
          </p>
          <h3 className="text-2xl font-bold mb-2">Request received</h3>
          <p className="text-ink max-w-prose mx-auto">
            It’s saved, and the salon can see it. We’ll text you a confirmation
            within the hour — a request isn’t a confirmed slot until we do.
          </p>
          <p className="mt-5 text-ink">
            Your reference is{" "}
            <strong className="font-extrabold tracking-wide">
              {state.reference}
            </strong>
            . Quote it if you ring us on{" "}
            <a
              href="tel:+441174960184"
              className="reactive font-semibold text-door underline underline-offset-4 hover:text-door-deep rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-door"
            >
              0117 496 0184
            </a>
            .
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-canvas rounded-3xl card-shadow p-6 sm:p-10">
      {state.status === "failed" && (
        <div
          role="alert"
          className="mb-6 rounded-xl border-2 border-alarm bg-alarm/10 px-4 py-3 text-alarm"
        >
          <p className="font-bold">Your request was not saved.</p>
          <p>{state.message}</p>
        </div>
      )}

      {state.status === "invalid" && (
        <div
          role="alert"
          className="mb-6 rounded-xl border-2 border-alarm bg-alarm/10 px-4 py-3 text-alarm"
        >
          <p className="font-bold">
            There{" "}
            {Object.keys(errors).length === 1
              ? "is one thing"
              : `are ${Object.keys(errors).length} things`}{" "}
            to fix before we can take this.
          </p>
        </div>
      )}

      <form action={formAction} noValidate>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor={fieldId("customer_name")}
              className="block text-sm font-bold mb-2"
            >
              Your name
            </label>
            <input
              id={fieldId("customer_name")}
              name="customer_name"
              defaultValue={values.customer_name}
              autoComplete="name"
              required
              aria-invalid={invalid("customer_name")}
              aria-describedby={describedBy("customer_name")}
              className={fieldClass}
            />
            <FieldError
              id={errorId("customer_name")}
              message={errors.customer_name}
            />
          </div>

          <div>
            <label
              htmlFor={fieldId("email")}
              className="block text-sm font-bold mb-2"
            >
              Email
            </label>
            <input
              id={fieldId("email")}
              name="email"
              type="email"
              inputMode="email"
              defaultValue={values.email}
              autoComplete="email"
              required
              aria-invalid={invalid("email")}
              aria-describedby={describedBy("email")}
              className={fieldClass}
            />
            <FieldError id={errorId("email")} message={errors.email} />
          </div>

          <div>
            <label
              htmlFor={fieldId("phone")}
              className="block text-sm font-bold mb-2"
            >
              Phone
            </label>
            <input
              id={fieldId("phone")}
              name="phone"
              type="tel"
              inputMode="tel"
              defaultValue={values.phone}
              autoComplete="tel"
              required
              aria-invalid={invalid("phone")}
              aria-describedby={describedBy("phone")}
              className={fieldClass}
            />
            <FieldError id={errorId("phone")} message={errors.phone} />
          </div>

          <div>
            <label
              htmlFor={fieldId("pet_name")}
              className="block text-sm font-bold mb-2"
            >
              Pet’s name
            </label>
            <input
              id={fieldId("pet_name")}
              name="pet_name"
              defaultValue={values.pet_name}
              required
              aria-invalid={invalid("pet_name")}
              aria-describedby={describedBy("pet_name")}
              className={fieldClass}
            />
            <FieldError id={errorId("pet_name")} message={errors.pet_name} />
          </div>

          <div>
            <label
              htmlFor={fieldId("pet_type")}
              className="block text-sm font-bold mb-2"
            >
              Pet
            </label>
            <select
              id={fieldId("pet_type")}
              name="pet_type"
              defaultValue={values.pet_type || PET_TYPES[0].value}
              aria-invalid={invalid("pet_type")}
              aria-describedby={describedBy("pet_type")}
              className={fieldClass}
            >
              {PET_TYPES.map((p) => (
                <option key={p.value} value={p.value}>
                  {p.label}
                </option>
              ))}
            </select>
            <FieldError id={errorId("pet_type")} message={errors.pet_type} />
          </div>

          <div>
            <label
              htmlFor={fieldId("service")}
              className="block text-sm font-bold mb-2"
            >
              Service
            </label>
            <select
              id={fieldId("service")}
              name="service"
              defaultValue={values.service || SERVICES[0].value}
              aria-invalid={invalid("service")}
              aria-describedby={describedBy("service")}
              className={fieldClass}
            >
              {SERVICES.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
            <FieldError id={errorId("service")} message={errors.service} />
          </div>

          <div>
            <label
              htmlFor={fieldId("preferred_date")}
              className="block text-sm font-bold mb-2"
            >
              Date
            </label>
            <input
              id={fieldId("preferred_date")}
              name="preferred_date"
              type="date"
              min={todayISO()}
              max={lastBookableISO()}
              defaultValue={values.preferred_date}
              required
              aria-invalid={invalid("preferred_date")}
              aria-describedby={describedBy("preferred_date")}
              className={fieldClass}
            />
            <FieldError
              id={errorId("preferred_date")}
              message={errors.preferred_date}
            />
          </div>

          <div>
            <label
              htmlFor={fieldId("preferred_time")}
              className="block text-sm font-bold mb-2"
            >
              Time
            </label>
            <input
              id={fieldId("preferred_time")}
              name="preferred_time"
              type="time"
              defaultValue={values.preferred_time}
              required
              aria-invalid={invalid("preferred_time")}
              aria-describedby={describedBy("preferred_time")}
              className={fieldClass}
            />
            <FieldError
              id={errorId("preferred_time")}
              message={errors.preferred_time}
            />
          </div>
        </div>

        <div className="mt-5">
          <label
            htmlFor={fieldId("notes")}
            className="block text-sm font-bold mb-2"
          >
            Anything we should know?
          </label>
          <textarea
            id={fieldId("notes")}
            name="notes"
            rows={4}
            defaultValue={values.notes}
            aria-invalid={invalid("notes")}
            aria-describedby={describedBy("notes")}
            className={fieldClass}
          />
          <FieldError id={errorId("notes")} message={errors.notes} />
        </div>

        <button
          type="submit"
          disabled={pending}
          className="reactive press bg-door hover:bg-door-hover text-white font-bold text-lg py-4 rounded-full w-full mt-7 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-door disabled:opacity-70 disabled:hover:bg-door"
        >
          {pending ? "Sending…" : "Request this slot"}
        </button>
      </form>
    </div>
  );
}
