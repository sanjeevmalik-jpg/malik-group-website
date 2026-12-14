"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Open every new page at the very top, at once, instead of gliding up from where the last page was scrolled.
// Links to a section (a #hash) still jump straight to that section.
export function ScrollToTop() {
  const pathname = usePathname();
  useEffect(() => {
    const hash = window.location.hash;
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    if (target) target.scrollIntoView({ behavior: "instant", block: "start" });
    else window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}
