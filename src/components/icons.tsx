/**
 * The icon set. Before this, the page used seven unrelated visual languages —
 * 🐾 ✂️ 🏡 🎾 🎉 ☰ ✕ ★ — each with its own colour, weight and optical size, and
 * three of them dragged their own palette onto the page. Emoji also render
 * differently on every OS and cannot be themed: the footer paw came out
 * near-black on a near-black bar.
 *
 * These are drawn instead: one 24px grid, one 1.6px stroke, currentColor
 * throughout, so an icon is always the colour of the text it sits with.
 * The paw is the exception — it is the brand mark, so it is solid, and it is
 * the same geometry as src/app/icon.svg rather than a second paw.
 */

type IconProps = { className?: string };

const stroke = {
  fill: "none" as const,
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

/** Brand mark. Solid, because a wordmark should not be a line drawing. */
export function PawMark({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
      focusable="false"
      fill="currentColor"
    >
      <ellipse cx="32" cy="41" rx="13" ry="10.5" />
      <ellipse cx="17.5" cy="27" rx="6" ry="7.5" />
      <ellipse cx="27" cy="19" rx="6" ry="8" />
      <ellipse cx="39" cy="19" rx="6" ry="8" />
      <ellipse cx="47.5" cy="27" rx="6" ry="7.5" />
    </svg>
  );
}

export function ScissorsIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <g {...stroke}>
        <circle cx="6.5" cy="18" r="2.6" />
        <circle cx="17.5" cy="18" r="2.6" />
        <path d="M8.4 16.2 18.5 4M15.6 16.2 5.5 4" />
        <path d="M12 12.4 13.9 14.6" />
      </g>
    </svg>
  );
}

export function HouseIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <g {...stroke}>
        <path d="M3.5 10.6 12 4l8.5 6.6" />
        <path d="M5.6 12.2V19a1 1 0 0 0 1 1h10.8a1 1 0 0 0 1-1v-6.8" />
        <path d="M9.8 20v-4.3a2.2 2.2 0 0 1 4.4 0V20" />
      </g>
    </svg>
  );
}

export function BallIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <g {...stroke}>
        <circle cx="12" cy="12" r="8.4" />
        <path d="M5.1 7.4c3.3 1 5.6 3.7 6.2 7.2M18.9 7.4c-3.3 1-5.6 3.7-6.2 7.2" />
      </g>
    </svg>
  );
}

export function MenuIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <g {...stroke}>
        <path d="M4 7h16M4 12h16M4 17h16" />
      </g>
    </svg>
  );
}

export function CloseIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <g {...stroke}>
        <path d="M6 6l12 12M18 6 6 18" />
      </g>
    </svg>
  );
}

export function PlusIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <g {...stroke}>
        <path d="M12 5v14M5 12h14" />
      </g>
    </svg>
  );
}

export function MinusIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <g {...stroke}>
        <path d="M5 12h14" />
      </g>
    </svg>
  );
}

/**
 * Rating star. The old ★/☆ pair used one colour for both, so a four-star
 * review looked like a five-star one. Earned stars are solid; the rest are
 * the same outline at the same weight, which is a shape difference rather
 * than a colour difference.
 */
export function StarIcon({ filled, className }: IconProps & { filled: boolean }) {
  const path =
    "M12 3.6l2.63 5.33 5.88.85-4.25 4.15 1 5.86L12 17l-5.26 2.79 1-5.86-4.25-4.15 5.88-.85z";
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      {filled ? (
        <path d={path} fill="currentColor" />
      ) : (
        <path d={path} {...stroke} />
      )}
    </svg>
  );
}

/**
 * Confirmation mark. Replaces 🎉 — a party popper that said "done" directly
 * above a paragraph explaining that nothing is confirmed yet. A request has
 * been received; the mark should say received, not congratulations.
 */
export function ReceivedIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <g {...stroke}>
        <circle cx="12" cy="12" r="9" />
        <path d="M8 12.4l2.7 2.7L16 9.6" />
      </g>
    </svg>
  );
}
