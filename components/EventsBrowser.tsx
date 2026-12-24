"use client";

import { useMemo, useState, type ReactNode } from "react";
import {
  eventDateBadge,
  formatEventDateRange,
  formatEventTime,
  isUpcoming,
  monthLabel,
  type CommunityEvent,
} from "@/lib/events";
import { site } from "@/lib/site";

type CategoryStyle = { from: string; via: string; to: string; motif: ReactNode };

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

/* Simple line motifs drawn for this site; no outside artwork is used. */
const motifs = {
  temple: (
    <g {...stroke}>
      <path d="M32 6c3 5 3 8 0 11-3-3-3-6 0-11Z" />
      <path d="M32 17v5" />
      <path d="M20 34c0-8 5-13 12-13s12 5 12 13" />
      <path d="M16 34h32" />
      <path d="M20 34v18M44 34v18" />
      <path d="M27 52V43a5 5 0 0 1 10 0v9" />
      <path d="M12 52h40" />
      <path d="M14 57h36" />
    </g>
  ),
  gurdwara: (
    <g {...stroke}>
      <path d="M32 5v6" />
      <circle cx="32" cy="13" r="2" />
      <path d="M24 30c0-7 3.5-12 8-12s8 5 8 12" />
      <path d="M20 30h24" />
      <path d="M14 36c0-4 2-7 5-7s5 3 5 7" />
      <path d="M40 36c0-4 2-7 5-7s5 3 5 7" />
      <path d="M12 36h10M42 36h10" />
      <path d="M14 36v16M24 30v22M40 30v22M50 36v16" />
      <path d="M28 52v-8a4 4 0 0 1 8 0v8" />
      <path d="M10 52h44" />
      <path d="M12 57h40" />
    </g>
  ),
  satsang: (
    <g {...stroke}>
      <path d="M32 50c-9-6-16-11-16-19a8 8 0 0 1 16-3 8 8 0 0 1 16 3c0 8-7 13-16 19Z" />
      <path d="M32 28v12" />
      <path d="M26 34c2 3 4 5 6 6M38 34c-2 3-4 5-6 6" />
      <path d="M32 8v5M22 12l2.5 4M42 12l-2.5 4" />
    </g>
  ),
  community: (
    <g {...stroke}>
      <circle cx="32" cy="20" r="6" />
      <path d="M21 46c0-7 5-12 11-12s11 5 11 12" />
      <circle cx="15" cy="25" r="4.5" />
      <path d="M6 46c0-6 4-10 9-10 2 0 3.8.6 5.2 1.7" />
      <circle cx="49" cy="25" r="4.5" />
      <path d="M58 46c0-6-4-10-9-10-2 0-3.8.6-5.2 1.7" />
      <path d="M6 52h52" />
    </g>
  ),
  music: (
    <g {...stroke}>
      <path d="M26 44V14l22-5v28" />
      <path d="M26 22l22-5" />
      <ellipse cx="20" cy="45" rx="6" ry="4.5" transform="rotate(-20 20 45)" />
      <ellipse cx="42" cy="38" rx="6" ry="4.5" transform="rotate(-20 42 38)" />
    </g>
  ),
  festival: (
    <g {...stroke}>
      <path d="M32 8l3 7 7-3-3 7 7 3-7 3 3 7-7-3-3 7-3-7-7 3 3-7-7-3 7-3-3-7 7 3Z" />
      <path d="M32 40v6" />
      <path d="M25 52c0-4 3-6 7-6s7 2 7 6Z" />
      <path d="M22 52h20" />
      <path d="M12 18l2 2M52 18l-2 2M10 34h3M51 34h3" />
    </g>
  ),
  dance: (
    <g {...stroke}>
      <circle cx="33" cy="11" r="4" />
      <path d="M33 15c-1 6-4 9-8 12" />
      <path d="M33 17c4 2 8 1 12-2" />
      <path d="M31 24c-3 6-8 9-14 9" />
      <path d="M31 24c3 5 3 11 0 16l-6 10" />
      <path d="M31 32c5 3 9 8 10 16" />
      <path d="M12 54h42" />
    </g>
  ),
  food: (
    <g {...stroke}>
      <path d="M12 34h40a20 20 0 0 1-40 0Z" />
      <path d="M8 34h48" />
      <path d="M20 54h24" />
      <path d="M26 26c-2-3 2-5 0-8M32 26c-2-3 2-5 0-8M38 26c-2-3 2-5 0-8" />
    </g>
  ),
  kids: (
    <g {...stroke}>
      <path d="M32 8l20 18H12Z" />
      <path d="M32 26v20" />
      <path d="M32 46c0 4-5 5-6 2" />
      <path d="M12 26c5 3 5 3 10 0 5 3 5 3 10 0 5 3 5 3 10 0 5 3 5 3 10 0" />
    </g>
  ),
  default: (
    <g {...stroke}>
      <rect x="14" y="14" width="36" height="36" rx="5" />
      <path d="M14 25h36" />
      <path d="M23 9v9M41 9v9" />
      <path d="M23 33h4M30 33h4M37 33h4M23 41h4M30 41h4M37 41h4" />
    </g>
  ),
};

/* Navy, copper and warm neutral gradients from the site palette. Any category not listed
   (including new ones added by the weekly refresh) gets one of the fallback palettes,
   picked consistently from its name, with the default calendar motif. */
const palettes = {
  navy: { from: "#1a365d", via: "#24477a", to: "#10243f" },
  copper: { from: "#9a3e14", via: "#b8562a", to: "#6e2b0d" },
  slate: { from: "#2f4a68", via: "#3d5a7a", to: "#1c3149" },
  dusk: { from: "#3b3358", via: "#4a3f6b", to: "#241f38" },
  teal: { from: "#1f4d55", via: "#2a626b", to: "#14343a" },
  bronze: { from: "#6b4a2b", via: "#86603a", to: "#46301b" },
};

const known: Record<string, { palette: keyof typeof palettes; motif: keyof typeof motifs }> = {
  temple: { palette: "navy", motif: "temple" },
  gurdwara: { palette: "copper", motif: "gurdwara" },
  satsang: { palette: "dusk", motif: "satsang" },
  community: { palette: "teal", motif: "community" },
  music: { palette: "bronze", motif: "music" },
  festival: { palette: "copper", motif: "festival" },
  dance: { palette: "dusk", motif: "dance" },
  food: { palette: "bronze", motif: "food" },
  kids: { palette: "teal", motif: "kids" },
  family: { palette: "teal", motif: "community" },
};

const fallbackPalettes: (keyof typeof palettes)[] = ["slate", "navy", "teal", "bronze", "dusk", "copper"];

function categoryStyle(category: string): CategoryStyle {
  const key = (category || "").trim().toLowerCase();
  const match = known[key];
  if (match) return { ...palettes[match.palette], motif: motifs[match.motif] };
  // Also match a known word inside a longer label, e.g. "Temple Events" or "Live Music".
  const word = Object.keys(known).find((name) => key.split(/[^a-z]+/).includes(name));
  if (word) return { ...palettes[known[word].palette], motif: motifs[known[word].motif] };
  let hash = 0;
  for (const ch of key) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return { ...palettes[fallbackPalettes[hash % fallbackPalettes.length]], motif: motifs.default };
}

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className="mt-[0.2em] h-4 w-4 shrink-0 text-orange-deep" {...stroke} strokeWidth={1.8}>
      {children}
    </svg>
  );
}

const icons = {
  tag: (
    <Icon>
      <path d="M3 12V4h8l10 10-8 8L3 12Z" />
      <circle cx="7.5" cy="8.5" r="1.5" />
    </Icon>
  ),
  calendar: (
    <Icon>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </Icon>
  ),
  clock: (
    <Icon>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </Icon>
  ),
  pin: (
    <Icon>
      <path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12Z" />
      <circle cx="12" cy="9" r="2.5" />
    </Icon>
  ),
  ticket: (
    <Icon>
      <path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4V8Z" />
      <path d="M13 6v2M13 11v2M13 16v2" />
    </Icon>
  ),
};

function EventTile({ event }: { event: CommunityEvent }) {
  const style = categoryStyle(event.category);
  const badge = eventDateBadge(event);
  const time = formatEventTime(event);
  const multiDay = badge.day.length > 2;

  return (
    <li className="flex">
      <article className="flex w-full flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-[0_10px_30px_-18px_rgba(16,36,63,0.45)] transition-shadow hover:shadow-[0_16px_36px_-18px_rgba(16,36,63,0.55)]">
        <div
          className="relative h-40 overflow-hidden sm:h-44"
          style={{ background: `linear-gradient(135deg, ${style.from} 0%, ${style.via} 55%, ${style.to} 100%)` }}
        >
          <svg
            aria-hidden="true"
            focusable="false"
            className="absolute inset-0 h-full w-full text-white/10"
            viewBox="0 0 400 176"
            preserveAspectRatio="xMidYMid slice"
          >
            <circle cx="200" cy="88" r="70" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="200" cy="88" r="100" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="200" cy="88" r="130" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="20" cy="160" r="40" fill="currentColor" opacity="0.5" />
            <circle cx="385" cy="10" r="34" fill="currentColor" opacity="0.5" />
          </svg>
          <svg
            aria-hidden="true"
            focusable="false"
            viewBox="0 0 64 64"
            className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 text-white/85"
          >
            {style.motif}
          </svg>
          <p
            className={`absolute left-3 top-3 flex min-w-[3.75rem] flex-col items-center rounded-xl bg-white px-2.5 py-1.5 text-center leading-none text-navy shadow-md ${
              multiDay ? "min-w-[4.75rem]" : ""
            }`}
          >
            <span className="sr-only">{badge.label}</span>
            <span aria-hidden="true" className={`font-display font-semibold ${multiDay ? "text-2xl" : "text-3xl"}`}>
              {badge.day}
            </span>
            <span aria-hidden="true" className="mt-1 text-xs font-bold uppercase tracking-[0.14em] text-orange-deep">
              {badge.month}
            </span>
          </p>
          <p className="absolute right-3 top-3 max-w-[55%] truncate rounded-full bg-white/95 px-3 py-1 text-xs font-bold uppercase tracking-[0.1em] text-navy shadow-sm">
            {event.category}
          </p>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <h3 className="text-xl leading-snug text-navy sm:text-[1.35rem]">{event.title}</h3>
          <dl className="mt-3 space-y-1.5 text-[0.95rem] text-slate">
            <div className="flex items-start gap-2">
              <dt className="sr-only">Category</dt>
              {icons.tag}
              <dd className="font-semibold text-orange-deep">{event.category}</dd>
            </div>
            <div className="flex items-start gap-2">
              <dt className="sr-only">Date</dt>
              {icons.calendar}
              <dd>{formatEventDateRange(event)}</dd>
            </div>
            {time ? (
              <div className="flex items-start gap-2">
                <dt className="sr-only">Time</dt>
                {icons.clock}
                <dd>{time}</dd>
              </div>
            ) : null}
            <div className="flex items-start gap-2">
              <dt className="sr-only">Location</dt>
              {icons.pin}
              <dd>
                {event.venue}, {event.city}
              </dd>
            </div>
            {event.price ? (
              <div className="flex items-start gap-2">
                <dt className="sr-only">Price</dt>
                {icons.ticket}
                <dd className="font-semibold text-navy">{event.price}</dd>
              </div>
            ) : null}
          </dl>
          {event.description ? (
            <p className="mt-3 line-clamp-3 text-[0.95rem] leading-relaxed text-slate">{event.description}</p>
          ) : null}
          <div className="mt-auto pt-5">
            <a
              href={event.sourceUrl}
              target="_blank"
              rel="noopener"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-navy px-5 text-sm font-semibold text-white hover:bg-navy-deep"
            >
              View Details
              <span className="sr-only"> for {event.title} (opens the organizer&apos;s listing in a new tab)</span>
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className="h-4 w-4" {...stroke} strokeWidth={2}>
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </a>
          </div>
        </div>
      </article>
    </li>
  );
}

export function EventsBrowser({ events }: { events: CommunityEvent[] }) {
  const [category, setCategory] = useState("All");
  const [city, setCity] = useState("All");
  const upcoming = useMemo(() => events.filter((event) => isUpcoming(event)), [events]);
  const categories = ["All", ...new Set(upcoming.map((event) => event.category))];
  const cities = ["All", ...new Set(upcoming.map((event) => event.city))];
  const visible = upcoming.filter(
    (event) => (category === "All" || event.category === category) && (city === "All" || event.city === city),
  );
  const months = [...new Set(visible.map((event) => event.date.slice(0, 7)))];

  return (
    <div>
      <div className="flex flex-wrap gap-2" aria-label="Filter events">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={category === item}
            onClick={() => setCategory(item)}
            className={`min-h-11 rounded-full px-4 text-sm font-semibold ${category === item ? "bg-navy text-white" : "border border-line bg-white text-navy"}`}
          >
            {item}
          </button>
        ))}
        {cities.map((item) => (
          <button
            key={`city-${item}`}
            type="button"
            aria-pressed={city === item}
            onClick={() => setCity(item)}
            className={`min-h-11 rounded-full px-4 text-sm font-semibold ${city === item ? "bg-orange-deep text-white" : "border border-line bg-white text-navy"}`}
          >
            {item === "All" ? "All cities" : item}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {visible.length} {visible.length === 1 ? "event" : "events"} shown
      </p>
      {visible.length === 0 ? (
        <p className="mt-8 rounded-3xl border border-line bg-white p-6 text-lg text-slate">
          No upcoming events match this filter. Check back after the next update, or ask Sanjeev what is on the calendar.
        </p>
      ) : (
        months.map((month) => {
          const monthEvents = visible.filter((event) => event.date.startsWith(month));
          return (
            <section key={month} className="mt-10">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-3">
                <h2 className="text-3xl text-navy">{monthLabel(`${month}-01`)}</h2>
                <p className="text-sm font-semibold text-muted">
                  {monthEvents.length} {monthEvents.length === 1 ? "event" : "events"}
                </p>
              </div>
              <ul className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
                {monthEvents.map((event) => (
                  <EventTile key={`${event.date}-${event.title}`} event={event} />
                ))}
              </ul>
            </section>
          );
        })
      )}
      <div className="mt-12 rounded-3xl bg-navy p-6 text-white sm:p-8">
        <h2 className="text-3xl text-white">Going with family or friends?</h2>
        <p className="mt-3 max-w-2xl text-white/90">
          Sanjeev can help you look at homes around the time you are in town. Call, text, or email.
        </p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a href={site.phoneTel} className="inline-flex min-h-11 items-center justify-center rounded-full bg-white px-5 font-semibold text-navy">
            Call {site.phoneDisplay}
          </a>
          <a href={site.smsTel} className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/40 px-5 font-semibold text-white">
            Text {site.phoneDisplay}
          </a>
          <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/40 px-5 font-semibold text-white">
            {site.email}
          </a>
        </div>
      </div>
    </div>
  );
}
