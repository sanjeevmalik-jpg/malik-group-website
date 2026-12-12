"use client";

import Image from "next/image";
import { trackMortgageApplyClick } from "@/components/Analytics";
import { mortgage } from "@/lib/site";

const applyButton =
  "inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-navy px-6 text-center text-base font-semibold text-white transition hover:bg-navy-deep";

function NewTabIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
    </svg>
  );
}

/** Opens the online mortgage application in a new tab and records the click in Google Analytics. */
export function MortgageApplyButton({ location, children = "Start My Application" }: { location: string; children?: React.ReactNode }) {
  return (
    <a
      href={mortgage.applyUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={applyButton}
      onClick={() => trackMortgageApplyClick(`${location}_button`)}
    >
      {children}
      <NewTabIcon />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

/** The application QR code. Tapping it opens the same application in a new tab. */
export function MortgageQrLink({ location, size = 180 }: { location: string; size?: number }) {
  return (
    <a
      href={mortgage.applyUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block rounded-2xl border border-line bg-white p-4 shadow-sm transition hover:border-navy/40"
      onClick={() => trackMortgageApplyClick(`${location}_qr`)}
    >
      <Image src={mortgage.qrSrc} alt="QR code that opens Sanjeev Malik's online mortgage application" width={size} height={size} unoptimized />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
