"use client";

import { useEffect, useState } from "react";
import reviewsFile from "@/data/google-reviews.json";
import { site } from "@/lib/site";

type GoogleReview = {
  name: string;
  date: string;
  rating: number;
  text: string;
  sourceId: string;
};

const reviews = reviewsFile.reviews as GoogleReview[];

function formatDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)));
}

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5a5.6 5.6 0 0 1-2.4 3.7v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8Z" />
      <path fill="#34A853" d="M12 24c3.2 0 5.9-1.1 7.9-2.9l-3.9-3c-1.1.7-2.4 1.2-4 1.2-3.1 0-5.7-2.1-6.6-4.9H1.4v3.1A12 12 0 0 0 12 24Z" />
      <path fill="#FBBC05" d="M5.4 14.4A7.2 7.2 0 0 1 5 12c0-.8.1-1.6.4-2.4V6.5H1.4A12 12 0 0 0 0 12c0 1.9.5 3.8 1.4 5.5l4-3.1Z" />
      <path fill="#EA4335" d="M12 4.8c1.7 0 3.3.6 4.5 1.8l3.4-3.4A12 12 0 0 0 1.4 6.5l4 3.1C6.3 6.8 8.9 4.8 12 4.8Z" />
    </svg>
  );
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

export function GoogleReviewCarousel() {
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
  }, [paused, reduceMotion, index]);

  if (reviews.length === 0) return null;

  const step = (delta: number) => setIndex((current) => (current + delta + reviews.length) % reviews.length);
  const visible = Array.from({ length: Math.min(perPage, reviews.length) }, (_, offset) => reviews[(index + offset) % reviews.length]);

  return (
    <div
      className="mt-8"
      role="region"
      aria-roledescription="carousel"
      aria-label="Google reviews"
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
          <GoogleMark />
          Google Reviews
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
            aria-label="Previous Google review"
            onClick={() => step(-1)}
          >
            ‹
          </button>
          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-navy/20 bg-white font-semibold text-navy"
            aria-label="Next Google review"
            onClick={() => step(1)}
          >
            ›
          </button>
        </div>
        <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Choose a Google review">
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
      <p className="mt-4 text-sm text-slate">160+ Google reviews. These quotes are copied from the public Google reviews on Trustindex, checked {reviewsFile.fetched}, without edits.</p>
      <a
        href={site.googleBusinessUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-flex min-h-11 items-center font-semibold text-navy underline decoration-orange underline-offset-4"
      >
        Read all reviews on Google
      </a>
    </div>
  );
}
