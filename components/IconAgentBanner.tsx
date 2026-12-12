import Image from "next/image";
import { IconAgentBadge } from "@/components/ui";

const gold = "#e9c46a";

const stats = [
  { value: "$100M+", label: "In Real Estate Sales" },
  { value: "225+", label: "Families Served" },
  { value: "15+", label: "Years of Experience" },
];

// A laurel branch: leaves set along a gentle arc. Mirrored for the right side.
const stem = { x0: 44, y0: 116, x1: 6, y1: 74, x2: 30, y2: 6 };

function stemPoint(t: number) {
  const u = 1 - t;
  const x = u * u * stem.x0 + 2 * u * t * stem.x1 + t * t * stem.x2;
  const y = u * u * stem.y0 + 2 * u * t * stem.y1 + t * t * stem.y2;
  const dx = 2 * u * (stem.x1 - stem.x0) + 2 * t * (stem.x2 - stem.x1);
  const dy = 2 * u * (stem.y1 - stem.y0) + 2 * t * (stem.y2 - stem.y1);
  return { x, y, angle: (Math.atan2(dy, dx) * 180) / Math.PI + 90 };
}

const round = (n: number) => Math.round(n * 100) / 100;

const laurelLeaves = Array.from({ length: 8 }, (_, i) => {
  const p = stemPoint(0.1 + i * 0.11);
  return [-40, 40].map((tilt) => ({ x: round(p.x), y: round(p.y), rotate: round(p.angle + tilt) }));
}).flat();

const laurelTip = stemPoint(1);

function Laurel({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 60 120"
      className={`hidden h-24 w-12 shrink-0 sm:block sm:h-[5.5rem] sm:w-11 ${flip ? "-scale-x-100" : ""}`}
      aria-hidden="true"
      fill={gold}
    >
      <path
        d={`M${stem.x0} ${stem.y0}Q${stem.x1} ${stem.y1} ${stem.x2} ${stem.y2}`}
        fill="none"
        stroke={gold}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {laurelLeaves.map((leaf, i) => (
        <ellipse key={i} cx="0" cy="-7" rx="3.2" ry="7.5" transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.rotate})`} />
      ))}
      <ellipse cx="0" cy="-6" rx="3" ry="7" transform={`translate(${round(laurelTip.x)} ${round(laurelTip.y)}) rotate(${round(laurelTip.angle)})`} />
    </svg>
  );
}

const bannerAlt =
  "eXp Realty ICON Agent logo. Five-time consecutive eXp Realty ICON Agent, recognized for exceptional production and contributions to the real estate community. $100M+ in real estate sales, 225+ families served, 15+ years of experience.";

// Laptops and up show Sanjeev's banner artwork. Phones and tablets get a coded
// version, because the artwork's small print would be too small to read there.
export function IconAgentBanner({ className = "" }: { className?: string }) {
  return (
    <section aria-labelledby="icon-agent-heading" className={className}>
      <h3 id="icon-agent-heading" className="sr-only">
        Five-time consecutive eXp Realty ICON Agent
      </h3>
      <Image
        src="/icon-agent-banner.webp"
        alt={bannerAlt}
        width={2000}
        height={490}
        sizes="(min-width: 1152px) 1088px, 100vw"
        className="hidden h-auto w-full overflow-hidden rounded-3xl border border-line shadow-lg shadow-navy/10 lg:block"
      />
      <PhoneBanner />
    </section>
  );
}

function PhoneBanner() {
  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-lg shadow-navy/10 md:grid md:grid-cols-[minmax(0,0.75fr)_minmax(0,2fr)] lg:hidden">
      {/* Same studio-grey backdrop as the profile photo; the logo's white is multiplied into it. */}
      <div className="flex items-center justify-center bg-[radial-gradient(ellipse_at_50%_40%,#f4f5f7_0%,#e3e6ea_55%,#c9ced5_100%)] p-5 sm:p-6">
        <IconAgentBadge size={170} className="mix-blend-multiply" />
      </div>
      <div className="bg-gradient-to-br from-navy to-navy-deep px-5 py-6 text-center text-white sm:px-8 sm:py-7">
        <div className="flex items-center justify-center gap-2 sm:gap-5">
          <Laurel />
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white sm:text-sm">
              Five-Time Consecutive
            </p>
            <p className="mt-1 font-display text-3xl font-bold leading-tight sm:text-[2.6rem]" style={{ color: gold }}>
              eXp Realty ICON Agent
            </p>
          </div>
          <Laurel flip />
        </div>
        <p className="mx-auto mt-2 text-sm italic leading-relaxed text-white/90">
          Recognized for exceptional production and contributions to the real estate community.
        </p>
        <ul className="mt-5 grid grid-cols-3 divide-x divide-white/25">
          {stats.map((stat) => (
            <li key={stat.label} className="px-2">
              <p className="font-display text-lg font-bold leading-none min-[400px]:text-2xl sm:text-3xl" style={{ color: gold }}>
                {stat.value}
              </p>
              <p className="mt-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-white/85 sm:text-xs">{stat.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function CommitmentBanner({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <span className="hidden h-px flex-1 bg-line sm:block" aria-hidden="true" />
      <p className="text-center font-display text-xl font-semibold italic text-navy sm:text-3xl">
        Your{" "}Goals. Your{" "}Investment. My{" "}Commitment.
      </p>
      <span className="hidden h-px flex-1 bg-line sm:block" aria-hidden="true" />
    </div>
  );
}
