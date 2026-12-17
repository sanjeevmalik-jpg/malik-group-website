"use client";

import { useState } from "react";

type Video = {
  id: string;
  label: string;
  title: string;
  duration: string;
  alt: string;
  summary: string;
};

// Three featured client videos from youtube.com/@sanjeevmalik. Each card shows a still image only;
// the YouTube player loads when the visitor presses play, so the page carries no YouTube code until then.
const videos: Video[] = [
  {
    id: "fdfzqyEP6Cc",
    label: "First-Time Buyer",
    title: "Buying with Confidence",
    duration: "0:39",
    alt: "Valery, a first-time home buyer, talking about his purchase",
    summary:
      "Valery found Sanjeev through Zillow and toured a home the same day. After comparing condos and houses, he made a same-day offer with a 24-hour deadline on a home in Apopka. The seller accepted, and Valery closed on his first home.",
  },
  {
    id: "cLRNZMynx9U",
    label: "Seller Success Story",
    title: "Navigating the Selling Process",
    duration: "1:19",
    alt: "A longtime client describing buying and selling with Sanjeev",
    summary:
      "A local business owner has bought and sold with Sanjeev more than once. He says Sanjeev works for his client, answers right away and stays involved from start to finish, and he recommends him to friends and colleagues.",
  },
  {
    id: "lJeKQFtNlmY",
    label: "Relocation Experience",
    title: "Moving to Central Florida",
    duration: "1:10",
    alt: "Kiran and Amar at the closing of their new Central Florida home",
    summary:
      "Kiran and Amar were starting a new chapter in Florida. They say Sanjeev never pushed them toward a home, explained the strengths of each property and stayed patient at every step.",
  },
];

function VideoPlayer({ video }: { video: Video }) {
  const [playing, setPlaying] = useState(false);
  const name = `${video.label}: ${video.title}`;

  if (playing) {
    const params = new URLSearchParams({
      autoplay: "1", // starts only because the visitor pressed play; nothing plays on page load
      cc_load_policy: "1", // captions on
      cc_lang_pref: "en",
      hl: "en",
      rel: "0",
      playsinline: "1",
    });
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${video.id}?${params}`}
        title={`Video testimonial – ${name}`}
        allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        allowFullScreen
        className="absolute inset-0 h-full w-full border-0"
      />
    );
  }

  return (
    <button type="button" onClick={() => setPlaying(true)} aria-label={`Play video: ${name} (${video.duration})`} className="group absolute inset-0 block w-full cursor-pointer">
      {/* A plain lazy image keeps this to one small file from YouTube's image server. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
        alt={video.alt}
        width={480}
        height={360}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" aria-hidden="true" />
      <span
        className="absolute left-1/2 top-1/2 flex h-14 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl bg-navy/85 shadow-lg transition group-hover:bg-orange group-focus-visible:bg-orange"
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 text-white" fill="currentColor">
          <path d="M8 5.5v13l10.5-6.5L8 5.5Z" />
        </svg>
      </span>
      <span className="absolute bottom-2 right-2 rounded bg-black/75 px-1.5 py-0.5 text-xs font-semibold text-white" aria-hidden="true">
        {video.duration}
      </span>
    </button>
  );
}

// anchor={false} when the page puts the "video-testimonials" id on a wrapper that also holds the heading.
export function VideoTestimonials({ className = "", anchor = true }: { className?: string; anchor?: boolean }) {
  return (
    <div id={anchor ? "video-testimonials" : undefined} className={`scroll-mt-36 ${className}`}>
      <ul className="grid gap-6 md:grid-cols-3">
        {videos.map((video) => (
          <li key={video.id} className="flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
            <div className="relative aspect-video overflow-hidden bg-navy-deep">
              <VideoPlayer video={video} />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange-deep">{video.label}</p>
              <h3 className="mt-2 font-sans text-xl font-semibold text-navy">{video.title}</h3>
              <p className="mt-2 leading-relaxed text-slate">{video.summary}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-center">
        <a
          href="https://www.youtube.com/@sanjeevmalik"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center font-semibold text-navy underline decoration-orange underline-offset-4"
        >
          More videos on YouTube
        </a>
      </p>
    </div>
  );
}
