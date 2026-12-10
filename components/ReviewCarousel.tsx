"use client";

import { useEffect, useState, type ReactNode } from "react";

export type ReviewItem = {
  name: string;
  date: string;
  rating: number;
  text: string;
  sourceId: string;
  context?: string;
};

function formatDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)));
}

function Stars({ rating }: { rating: number }) {
  return (
    <p className="mt-3 flex items-center gap-1 text-orange" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" className="h-4 w-4" aria-hidden="true">
          <path
            fill={i < rating ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="1.2"
            d="m10 1.8 2.2 4.6 5 .7-3.6 3.5.9 5L10 13.2 5.5 15.6l.9-5L2.8 7.1l5-.7L10 1.8Z"
          />
        </svg>
      ))}
    </p>
  );
}

export function ReviewCarousel({
  reviews,
  label,
  shortName,
  ariaLabel,
  mark,
  profileUrl,
  linkText,
  footnote,
}: {
  reviews: ReviewItem[];
  label: string;
  shortName: string;
  ariaLabel: string;
  mark: ReactNode;
  profileUrl: string;
  linkText: string;
  footnote: string;
}) {
  const [index, setIndex] = useState(0);
  const [perPage, setPerPage] = useState(1);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1024px)");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      setPerPage(wide.matches ? 3 : 1);
      setReduceMotion(motion.matches);
    };
    apply();
    wide.addEventListener("change", apply);
    motion.addEventListener("change", apply);
    return () => {
      wide.removeEventListener("change", apply);
      motion.removeEventListener("change", apply);
    };
  }, []);

  useEffect(() => {
    if (paused || reduceMotion || reviews.length < 2) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % reviews.length);
    }, 6000);
    return () => window.clearInterval(id);
  }, [paused, reduceMotion, index, reviews.length]);

  if (reviews.length === 0) return null;

  const step = (delta: number) => setIndex((current) => (current + delta + reviews.length) % reviews.length);
  const visible = Array.from({ length: Math.min(perPage, reviews.length) }, (_, offset) => reviews[(index + offset) % reviews.length]);

  return (
    <div
      className="mt-8"
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          step(1);
        }
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          step(-1);
        }
      }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
      }}
      onPointerDown={(event) => {
        if ((event.target as HTMLElement).closest("a, button")) return;
        event.currentTarget.dataset.swipe = String(event.clientX);
      }}
      onPointerUp={(event) => {
        const start = Number(event.currentTarget.dataset.swipe);
        delete event.currentTarget.dataset.swipe;
        if (!Number.isFinite(start)) return;
        const delta = event.clientX - start;
        if (delta > 48) step(-1);
        if (delta < -48) step(1);
      }}
    >
      <div className="flex items-end justify-between gap-4">
        <p className="inline-flex items-center gap-2 text-sm font-semibold text-navy">
          {mark}
          {label}
        </p>
        <p className="text-sm text-slate">
          {index + 1} of {reviews.length}
        </p>
      </div>
      <ul className="mt-4 grid gap-4 lg:grid-cols-3">
        {visible.map((review) => (
          <li key={review.sourceId}>
            <article className="flex h-full flex-col rounded-3xl border border-line bg-white p-6" aria-label={`${review.name}, ${review.rating} out of 5 stars`}>
              <Stars rating={review.rating} />
              {review.context ? <p className="mt-3 text-sm font-semibold text-navy">{review.context}</p> : null}
              <blockquote className="mt-4 flex-1 text-slate">
                <p>“{review.text}”</p>
              </blockquote>
              <p className="mt-5 font-display text-xl text-navy">{review.name}</p>
              <p className="text-sm text-muted">{formatDate(review.date)}</p>
            </article>
          </li>
        ))}
      </ul>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-navy/20 bg-white font-semibold text-navy"
            aria-label={`Previous ${shortName} review`}
            onClick={() => step(-1)}
          >
            ‹
          </button>
          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-navy/20 bg-white font-semibold text-navy"
            aria-label={`Next ${shortName} review`}
            onClick={() => step(1)}
          >
            ›
          </button>
        </div>
        <div className="flex flex-wrap justify-center gap-2" role="group" aria-label={`Choose a ${shortName} review`}>
          {reviews.map((review, dot) => (
            <button
              key={review.sourceId}
              type="button"
              aria-label={`Show review by ${review.name}`}
              aria-current={dot === index ? "true" : undefined}
              className="inline-flex min-h-11 min-w-11 items-center justify-center"
              onClick={() => setIndex(dot)}
            >
              <span className={`h-3 w-3 rounded-full ${dot === index ? "bg-navy" : "bg-navy/25"}`} />
            </button>
          ))}
        </div>
      </div>
      <p className="mt-4 text-sm text-slate">{footnote}</p>
      <a
        href={profileUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-flex min-h-11 items-center font-semibold text-navy underline decoration-orange underline-offset-4"
      >
        {linkText}
      </a>
    </div>
  );
}
