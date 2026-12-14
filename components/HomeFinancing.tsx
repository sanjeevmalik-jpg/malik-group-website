import Image from "next/image";
import Link from "next/link";
import { MortgageApplyButton, MortgageQrLink } from "@/components/MortgageApply";
import { mortgage } from "@/lib/site";

/**
 * Home financing card: calculator link, online application (button and QR code) and licensing lines.
 * The QR code is hidden on phones, where the button is the easier way in.
 */
export function HomeFinancing({
  headingLevel = "h2",
  location,
  framed = true,
  showQr = true,
}: {
  headingLevel?: "h1" | "h2";
  location: string;
  /** false when it sits inside another card and shouldn't draw its own border. */
  framed?: boolean;
  /** The homepage version leaves the QR code out. */
  showQr?: boolean;
}) {
  const Heading = headingLevel;
  const frame = framed ? "rounded-3xl border border-navy/10 bg-white shadow-sm" : "";
  return (
    <div className={`grid items-stretch gap-6 p-5 sm:p-7 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:gap-8 ${frame}`}>
      <div className="flex flex-col justify-center">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#a35f2a]">Home financing</p>
        <Heading id="home-financing" className="mt-2 text-3xl leading-tight text-navy sm:text-4xl">
          The right home, and a loan that fits it.
        </Heading>
        <p className="mt-3 text-lg leading-relaxed text-slate">
          Use the calculator to see what a home would cost you each month. When you&apos;re ready, you can apply online, and I&apos;ll go over the loan
          options with you.
        </p>
        <div className="mt-6 grid gap-3">
          <Link
            href="/mortgage#calculator"
            className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-navy/25 bg-white px-6 font-semibold text-navy transition hover:border-navy/50 hover:bg-[#eef2f7]"
          >
            Mortgage calculator
          </Link>
          <MortgageApplyButton location={location}>Apply for a mortgage</MortgageApplyButton>
        </div>
        <div className="mt-5 flex items-center justify-between gap-5">
          <div className="space-y-1.5 text-sm text-slate">
            <p>{mortgage.originator} | Mortgage Loan Originator</p>
            <p>
              NMLS #{mortgage.originatorNmls} | FL License #{mortgage.floridaLicense}
            </p>
            <p>
              {mortgage.company} | NMLS #{mortgage.companyNmls}
            </p>
          </div>
          {showQr && (
            <div className="hidden shrink-0 flex-col items-center gap-1 sm:flex">
              <MortgageQrLink location={location} size={112} />
              <p className="text-xs font-semibold text-navy">Scan to apply</p>
            </div>
          )}
        </div>
      </div>
      <div className="relative aspect-[3/2] overflow-hidden rounded-2xl md:aspect-auto md:min-h-[300px]">
        <Image
          src="/home-financing-meeting.webp"
          alt="Sanjeev Malik at his desk going over loan paperwork with a couple"
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover object-[60%_center]"
          priority={headingLevel === "h1"}
        />
      </div>
    </div>
  );
}
