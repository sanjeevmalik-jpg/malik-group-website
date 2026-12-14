import Image from "next/image";

/**
 * "Sanjeev Malik Real Estate" wordmark with a roof line, followed by the brokerage name.
 * Drawn in markup so it stays sharp at any size and needs no image file.
 */
export function BrandLogo({ showBrokerage = true }: { showBrokerage?: boolean }) {
  return (
    <span className="flex items-center gap-3 sm:gap-4">
      <span className="inline-flex flex-col leading-none">
        <svg viewBox="0 0 160 22" preserveAspectRatio="none" className="h-3 w-full text-[#b5652a] sm:h-4" aria-hidden="true">
          <path
            d="M3 21 62 3l59 18M96 11V4h8v10"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <span className="mt-0.5 whitespace-nowrap font-display text-[1.2rem] font-semibold tracking-tight text-navy sm:text-[1.6rem]">
          Sanjeev Malik
        </span>
        <span className="mt-1 flex items-center gap-2 text-[0.6rem] font-semibold uppercase tracking-[0.32em] text-[#a35f2a] sm:text-[0.68rem]">
          <span className="h-px flex-1 bg-[#a35f2a]/60" aria-hidden="true" />
          Real Estate
          <span className="h-px flex-1 bg-[#a35f2a]/60" aria-hidden="true" />
        </span>
      </span>
      {showBrokerage ? (
        <>
          <span className="hidden h-10 w-px bg-navy/25 sm:block" aria-hidden="true" />
          <Image
            src="/exp-icon-agent-trim.png"
            alt="eXp Realty ICON Agent"
            width={493}
            height={396}
            priority
            className="hidden h-12 w-auto sm:block lg:h-[3.4rem]"
          />
        </>
      ) : null}
    </span>
  );
}
