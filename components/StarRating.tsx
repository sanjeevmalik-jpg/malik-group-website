import type { ReactNode } from "react";

const STAR_PATH = "m10 1.8 2.2 4.6 5 .7-3.6 3.5.9 5L10 13.2 5.5 15.6l.9-5L2.8 7.1l5-.7L10 1.8Z";

export const GOOGLE_STAR = "#FBBC04";

// Five stars filled to the rating (supports fractions such as 4.9). Purely visual:
// pass `label` to announce the rating, or leave it out when the number is shown as text nearby.
export function StarRating({
  rating,
  color = "currentColor",
  sizeClass = "h-4 w-4",
  label,
}: {
  rating: number;
  color?: string;
  sizeClass?: string;
  label?: string;
}) {
  return (
    <span
      className="inline-flex items-center gap-0.5"
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    >
      {Array.from({ length: 5 }, (_, i) => {
        const fill = Math.max(0, Math.min(1, rating - i));
        return (
          <span key={i} className={`relative inline-block ${sizeClass}`}>
            <svg viewBox="0 0 20 20" className="absolute inset-0 h-full w-full" aria-hidden="true">
              <path d={STAR_PATH} fill="none" stroke={color} strokeWidth="1.2" />
            </svg>
            <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
              <svg viewBox="0 0 20 20" className={`h-full ${sizeClass}`} aria-hidden="true">
                <path d={STAR_PATH} fill={color} stroke={color} strokeWidth="1.2" />
              </svg>
            </span>
          </span>
        );
      })}
    </span>
  );
}

export function RatingBadge({
  href,
  mark,
  platform,
  rating,
  starColor,
  count,
  cta,
}: {
  href: string;
  mark: ReactNode;
  platform: string;
  rating: number;
  starColor: string;
  count: string;
  cta: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center gap-4 rounded-2xl border border-line bg-white px-5 py-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <span className="font-display text-4xl leading-none text-navy sm:text-5xl">{rating.toFixed(1)}</span>
      <span className="flex min-w-0 flex-col gap-1">
        <StarRating rating={rating} color={starColor} sizeClass="h-5 w-5" />
        <span className="inline-flex flex-wrap items-center gap-2 text-sm font-semibold text-navy">
          {mark}
          <span>
            {count} {platform} reviews
          </span>
        </span>
        <span className="text-sm font-semibold text-navy underline decoration-orange underline-offset-4">
          {cta}
          <span aria-hidden="true" className="ml-1 inline-block transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none">
            →
          </span>
        </span>
      </span>
    </a>
  );
}
