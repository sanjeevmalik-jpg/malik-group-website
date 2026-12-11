"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";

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
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)));
}

function initials(name: string) {
  const words = name.replace(/[“”"()]/g, " ").trim().split(/\s+/).filter(Boolean);
  if (words.length > 1) return (words[0][0] + words[words.length - 1][0]).toUpperCase();
  const capitals = name.match(/[A-Z]/g);
  if (capitals && capitals.length > 1) return capitals.slice(0, 2).join("");
  return name.slice(0, 1).toUpperCase();
}

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1 text-orange" role="img" aria-label={`${rating} out of 5 stars`}>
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
    </div>
  );
}

function ReviewCard({
  review,
  mark,
  expanded,
  onToggle,
}: {
  review: ReviewItem;
  mark: ReactNode;
  expanded: boolean;
  onToggle: () => void;
}) {
  const textId = useId();
  const textRef = useRef<HTMLParagraphElement>(null);
  // Guess from length for the first paint, then measure the real clamp.
  const [overflows, setOverflows] = useState(review.text.length > 180);

  useEffect(() => {
    const el = textRef.current;
    if (!el || expanded) return;
    const measure = () => setOverflows(el.scrollHeight > el.clientHeight + 1);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [expanded, review.text]);

  return (
    <article
      className="flex h-full flex-col rounded-3xl border border-line bg-white p-5 sm:p-6"
      aria-label={`${review.name}, ${review.rating} out of 5 stars`}
    >
      <div className="flex items-center justify-between gap-3">
        <Stars rating={review.rating} />
        {mark}
      </div>
      {review.context ? <p className="mt-3 text-sm font-semibold text-navy">{review.context}</p> : null}
      <blockquote className="mt-3 flex-1 text-slate">
        <p id={textId} ref={textRef} className={expanded ? undefined : "line-clamp-4"}>
          “{review.text}”
        </p>
      </blockquote>
      {overflows || expanded ? (
        <button
          type="button"
          className="mt-2 inline-flex min-h-11 items-center self-start font-semibold text-navy underline decoration-orange underline-offset-4"
          aria-expanded={expanded}
          aria-controls={textId}
          onClick={onToggle}
        >
          {expanded ? "Show less" : "Read more"}
        </button>
      ) : null}
      <div className="mt-4 flex items-center gap-3 border-t border-line pt-4">
        <span
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy/10 text-sm font-semibold text-navy"
          aria-hidden="true"
        >
          {initials(review.name)}
        </span>
        <div className="min-w-0">
          <p className="break-words font-display text-lg leading-snug text-navy">{review.name}</p>
          <p className="text-sm text-muted">{formatDate(review.date)}</p>
        </div>
      </div>
    </article>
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
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduceMotion(motion.matches);
    apply();
    motion.addEventListener("change", apply);
    return () => motion.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (paused || reduceMotion || expandedId || reviews.length < 2) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % reviews.length);
    }, 6000);
    return () => window.clearInterval(id);
  }, [paused, reduceMotion, expandedId, index, reviews.length]);

  if (reviews.length === 0) return null;

  const goTo = (next: number) => {
    setExpandedId(null);
    setIndex(((next % reviews.length) + reviews.length) % reviews.length);
  };
  const step = (delta: number) => goTo(index + delta);
  // Always render up to three cards; CSS shows 1 on phones, 2 on tablets, 3 on laptops and up.
  const visible = Array.from({ length: Math.min(3, reviews.length) }, (_, offset) => reviews[(index + offset) % reviews.length]);
  const slotClass = ["", "hidden sm:block", "hidden lg:block"];

  return (
    <div
      className="mt-8"
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.target !== event.currentTarget) return;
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
      <ul className="mt-4 grid items-start gap-4 sm:grid-cols-2 sm:items-stretch lg:grid-cols-3">
        {visible.map((review, slot) => (
          <li key={review.sourceId} className={`min-w-0 ${slotClass[slot]}`}>
            <ReviewCard
              review={review}
              mark={mark}
              expanded={expandedId === review.sourceId}
              onToggle={() => setExpandedId((current) => (current === review.sourceId ? null : review.sourceId))}
            />
          </li>
        ))}
      </ul>
      <div className="mt-5 flex items-center justify-between gap-4">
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
        <div className="hidden flex-wrap justify-end md:flex" role="group" aria-label={`Choose a ${shortName} review`}>
          {reviews.map((review, dot) => (
            <button
              key={review.sourceId}
              type="button"
              aria-label={`Show review by ${review.name}`}
              aria-current={dot === index ? "true" : undefined}
              className="inline-flex min-h-11 min-w-9 items-center justify-center"
              onClick={() => goTo(dot)}
            >
              <span className={`h-2.5 w-2.5 rounded-full ${dot === index ? "bg-navy" : "bg-navy/25"}`} />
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
