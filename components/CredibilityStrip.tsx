import Image from "next/image";
import { StatsBand } from "@/components/StatsBand";

const bannerAlt =
  "eXp Realty ICON Agent logo. Five-time consecutive eXp Realty ICON Agent, recognized for exceptional production and contributions to the real estate community. $100M+ in real estate sales, 225+ families served, 15+ years of experience.";

// Laptops show Sanjeev's ICON Agent banner artwork. On phones and tablets its small print
// would be too small to read, so they get the coded four-figure band instead.
export function CredibilityStrip() {
  return (
    <section className="border-b border-line bg-white py-14 sm:py-16" aria-label="Experience you can trust">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <h2 className="text-center text-3xl text-navy sm:text-4xl">Experience You Can Trust. Results That Speak.</h2>
        <Image
          src="/icon-agent-banner.webp"
          alt={bannerAlt}
          width={2000}
          height={490}
          sizes="(min-width: 1152px) 1088px, 100vw"
          className="mt-10 hidden h-auto w-full overflow-hidden rounded-3xl border border-line shadow-lg shadow-navy/10 lg:block"
        />
        <StatsBand className="mt-10 lg:hidden" />
      </div>
    </section>
  );
}
