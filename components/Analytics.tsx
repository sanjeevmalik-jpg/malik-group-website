"use client";

import { useEffect } from "react";
import { sendGAEvent } from "@next/third-parties/google";

// Sends a GA4 event when a visitor taps a call, text, or email link anywhere on the site.
export function ContactClickTracking() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as HTMLElement | null)?.closest?.("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") ?? "";
      const method = href.startsWith("tel:") ? "phone" : href.startsWith("sms:") ? "text" : href.startsWith("mailto:") ? "email" : null;
      if (!method) return;
      sendGAEvent("event", "contact_click", { method, page_path: window.location.pathname });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}

/** First time a visitor changes any calculator input on a page view. No amounts are sent. */
export function trackMortgageCalculatorUse() {
  sendGAEvent("event", "mortgage_calculator_use", { page_path: window.location.pathname });
}

/** A tap on the mortgage application QR code or button. */
export function trackMortgageApplyClick(linkLocation: string) {
  sendGAEvent("event", "mortgage_application_click", { link_location: linkLocation, page_path: window.location.pathname });
}

export function trackLead(sourcePage: string, dealType: string) {
  sendGAEvent("event", "generate_lead", { form_location: sourcePage, deal_type: dealType || "unspecified" });
}
