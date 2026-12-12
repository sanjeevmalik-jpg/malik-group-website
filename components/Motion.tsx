"use client";

import { useEffect, useRef } from "react";

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Fades in elements marked data-reveal as they scroll into view, once each.
// Content is fully visible without JavaScript; anything already on screen is never hidden.
export function ScrollReveal() {
  useEffect(() => {
    if (reducedMotion() || !("IntersectionObserver" in window)) return;
    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const below = items.filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.9);
    if (!below.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    for (const el of below) {
      el.classList.add("reveal-pending");
      observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);
  return null;
}

// Counts up from 0 to `value` once it is in view (on every page load). The real value is in
// the page (server-rendered and for screen readers). CSS hides the digits until counting starts
// (see .js-count in globals.css) and shows them after 3 s regardless, so they never stay hidden.
export function CountUp({ value, decimals = 0, suffix = "" }: { value: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const final = `${value.toFixed(decimals)}${suffix}`;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const show = (n: number) => {
      el.textContent = `${n.toFixed(decimals)}${suffix}`;
    };
    if (reducedMotion() || !("IntersectionObserver" in window)) {
      el.dataset.counting = "";
      return;
    }
    show(0);
    el.dataset.counting = "";
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / 1500);
          show(value * (1 - Math.pow(1 - t, 3)));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      show(value);
    };
  }, [value, decimals, suffix]);

  return (
    <>
      <span ref={ref} data-countup aria-hidden="true" className="tabular-nums">
        {final}
      </span>
      <span className="sr-only">{final}</span>
    </>
  );
}
