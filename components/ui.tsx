import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export const btnPrimary =
  "inline-flex min-h-11 items-center justify-center rounded-full bg-navy px-5 py-2.5 text-center text-base font-semibold text-white transition hover:bg-navy-deep";

export const btnSecondary =
  "inline-flex min-h-11 items-center justify-center rounded-full border border-navy/15 bg-white px-5 py-2.5 text-center text-base font-semibold text-navy transition hover:border-navy/40 hover:bg-sand";

export function Container({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
      <path
        fill="currentColor"
        d="M7.5 3.75h2.1c.4 0 .75.28.84.67l.7 3.02a.9.9 0 0 1-.24.86L9.4 9.8a12.1 12.1 0 0 0 4.8 4.8l1.5-1.5a.9.9 0 0 1 .86-.24l3.02.7c.39.09.67.44.67.84v2.1c0 .5-.4.9-.9.9A14.1 14.1 0 0 1 6.6 4.65c0-.5.4-.9.9-.9Z"
      />
    </svg>
  );
}

function ChatIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
      <path
        fill="currentColor"
        d="M5 5.5A2.5 2.5 0 0 1 7.5 3h9A2.5 2.5 0 0 1 19 5.5v7A2.5 2.5 0 0 1 16.5 15H10l-3.6 2.7c-.5.4-1.2 0-1.2-.6V15h-.2A2.5 2.5 0 0 1 5 12.5v-7Z"
      />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
      <path
        fill="currentColor"
        d="M4.5 6.25A2.25 2.25 0 0 1 6.75 4h10.5a2.25 2.25 0 0 1 2.25 2.25v11.5A2.25 2.25 0 0 1 17.25 20H6.75a2.25 2.25 0 0 1-2.25-2.25V6.25Zm1.7.9 5.8 3.87 5.8-3.87H6.2Zm11.55 1.55-6.1 4.07a1.1 1.1 0 0 1-1.2 0L4.35 8.7v9.05c0 .22.18.4.4.4h14.5a.4.4 0 0 0 .4-.4V8.7Z"
      />
    </svg>
  );
}

export function PhoneWithText({
  tone = "navy",
  label,
}: {
  tone?: "navy" | "light";
  label?: string;
}) {
  const color = tone === "light" ? "text-white decoration-white/70" : "text-navy decoration-orange/70";
  const link = `inline-flex min-h-11 items-center font-semibold underline underline-offset-4 ${color}`;
  return (
    <span className="inline-flex flex-wrap items-center gap-0.5 align-middle">
      <a href={site.phoneTel} aria-label={`Call ${site.phoneDisplay}`} className={`${link} px-0.5`}>
        {label ?? site.phoneDisplay}
      </a>
      <a
        href={site.smsTel}
        aria-label={`Text ${site.phoneDisplay}`}
        className={`inline-flex h-11 w-11 items-center justify-center rounded-full ${tone === "light" ? "text-white" : "text-navy"}`}
      >
        <ChatIcon />
        <span className="sr-only">Text {site.phoneDisplay}</span>
      </a>
    </span>
  );
}

export function EmailAddress({ tone = "navy" }: { tone?: "navy" | "light" }) {
  const color = tone === "light" ? "text-white decoration-white/70" : "text-navy decoration-orange/70";
  return (
    <a
      href={`mailto:${site.email}`}
      aria-label={`Email ${site.email}`}
      className={`inline-flex min-h-11 items-center break-all font-semibold underline underline-offset-4 ${color}`}
    >
      {site.email}
    </a>
  );
}

export function AboutContactLinks({ className = "" }: { className?: string }) {
  const item =
    "inline-flex min-h-12 items-center gap-2 rounded-full py-2 text-base font-semibold text-navy underline decoration-orange/70 underline-offset-4";
  return (
    <ul className={`mt-4 flex flex-wrap gap-x-6 gap-y-1 ${className}`}>
      <li>
        <a href={site.phoneTel} aria-label={`Call ${site.phoneDisplay}`} className={item}>
          <PhoneIcon />
          Call {site.phoneDisplay}
        </a>
      </li>
      <li>
        <a href={site.smsTel} aria-label={`Text ${site.phoneDisplay}`} className={item}>
          <ChatIcon />
          Text {site.phoneDisplay}
        </a>
      </li>
      <li>
        <a href={`mailto:${site.email}`} aria-label={`Email ${site.email}`} className={`${item} break-all`}>
          <MailIcon />
          {site.email}
        </a>
      </li>
    </ul>
  );
}

export function TextSanjeevButton() {
  return (
    <a
      href={site.smsTel}
      aria-label={`Text ${site.phoneDisplay}`}
      className="fixed right-4 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-orange-deep text-white shadow-lg bottom-[calc(5.75rem+env(safe-area-inset-bottom))] hover:bg-orange md:bottom-6 md:right-6"
    >
      <ChatIcon />
      <span className="sr-only">Text {site.phoneDisplay}</span>
    </a>
  );
}

export function ReachSanjeev({ className = "" }: { className?: string }) {
  return (
    <div className={`grid grid-cols-2 gap-2 ${className}`}>
      <a
        href={site.phoneTel}
        aria-label="Call Sanjeev at (321) 297-3009"
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-navy px-3 text-center text-base font-semibold text-white"
      >
        <PhoneIcon />
        Call Sanjeev
      </a>
      <a
        href={site.smsTel}
        aria-label="Text Sanjeev at (321) 297-3009"
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-orange-deep px-3 text-center text-base font-semibold text-white"
      >
        <ChatIcon />
        Text Sanjeev
      </a>
    </div>
  );
}

export function ConsultationCta({ className = "", centered = false }: { className?: string; centered?: boolean }) {
  return (
    <div className={`${centered ? "text-center" : ""} ${className}`}>
      <p>Planning your next move? Let’s connect.</p>
      <div className={`mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap ${centered ? "sm:justify-center" : ""}`}>
        <Link href="/contact" className={btnPrimary}>
          Schedule a Consultation
        </Link>
        <a href={site.phoneTel} className={btnSecondary} aria-label={`Call Sanjeev at ${site.phoneDisplay}`}>
          Call {site.phoneDisplay}
        </a>
      </div>
    </div>
  );
}

export function CtaLinks({
  searchLabel = "Search Homes",
  valueLabel = "What’s my home worth",
  className = "",
  tone = "default",
}: {
  searchLabel?: string;
  valueLabel?: string;
  className?: string;
  tone?: "default" | "onDark";
}) {
  const primary =
    tone === "onDark"
      ? "inline-flex min-h-11 items-center justify-center rounded-full bg-white px-5 py-2.5 text-center text-base font-semibold text-navy transition hover:bg-cream"
      : btnPrimary;
  const secondary =
    tone === "onDark"
      ? "inline-flex min-h-11 items-center justify-center rounded-full border border-white/75 bg-white/10 px-5 py-2.5 text-center text-base font-semibold text-white transition hover:bg-white/20"
      : btnSecondary;
  return (
    <div className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap ${className}`}>
      <a href={site.searchUrl} rel="noopener" className={primary}>
        {searchLabel}
      </a>
      <a href={site.valuationUrl} rel="noopener" className={secondary}>
        {valueLabel}
      </a>
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  children,
  before,
  media,
  agent = false,
}: {
  eyebrow?: string;
  title: string;
  children?: React.ReactNode;
  before?: React.ReactNode;
  media?: React.ReactNode;
  /** Show Sanjeev's small headshot chip in the top-right corner. */
  agent?: boolean;
}) {
  const topBar = <HeaderTopBar before={before} agent={agent} />;
  const eyebrowNode = eyebrow ? (
    <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange-deep">{eyebrow}</p>
  ) : null;
  const titleNode = <h1 className="mt-3 max-w-3xl text-4xl leading-[1.15] text-navy sm:text-5xl">{title}</h1>;

  if (!media) {
    return (
      <header className="border-b border-line bg-white">
        <Container className="py-12 sm:py-16">
          {topBar}
          {eyebrowNode}
          {titleNode}
          {children ? <div className="mt-5 max-w-2xl text-lg leading-relaxed text-slate">{children}</div> : null}
        </Container>
      </header>
    );
  }

  return (
    <header className="border-b border-line bg-white">
      <Container className="py-12 sm:py-16">
        {topBar}
        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-x-12 lg:gap-y-5 xl:gap-x-16">
          <div className="lg:col-start-1 lg:row-start-1">
            {eyebrowNode}
            {titleNode}
          </div>
          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">{media}</div>
          {children ? (
            <div className="max-w-2xl text-lg leading-relaxed text-slate lg:col-start-1 lg:row-start-2">{children}</div>
          ) : null}
        </div>
      </Container>
    </header>
  );
}

export function NameWithCredentials({
  className = "",
  credentialsClassName = "text-slate",
}: {
  className?: string;
  credentialsClassName?: string;
}) {
  return (
    <span className={className}>
      {site.agent}
      <span className={`whitespace-nowrap align-baseline text-[0.55em] font-semibold ${credentialsClassName}`}>
        , MBA, MS, GRI
      </span>
    </span>
  );
}

/**
 * Breadcrumbs on the left, Sanjeev's headshot chip on the right. When both
 * don't fit on one line (phones), the chip goes on its own line above, still right-aligned.
 */
export function HeaderTopBar({ before, agent = false }: { before?: React.ReactNode; agent?: boolean }) {
  if (!agent) return <>{before}</>;
  return (
    <div className="mb-4 flex flex-wrap-reverse items-center justify-between gap-x-4 gap-y-3 [&_nav]:mb-0">
      {before ? <div>{before}</div> : null}
      <AgentBadge className="ml-auto" />
    </div>
  );
}

/** Small headshot chip shown in the top-right corner of page headers. */
export function AgentBadge({ className = "" }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-3 rounded-full border border-line bg-white py-1.5 pl-1.5 pr-4 shadow-sm sm:gap-4 sm:py-2 sm:pl-2 sm:pr-6 ${className}`}>
      <span className="relative h-11 w-11 shrink-0 sm:h-16 sm:w-16 overflow-hidden rounded-full bg-[radial-gradient(ellipse_at_50%_35%,#f4f5f7_0%,#e3e6ea_55%,#c9ced5_100%)] ring-2 ring-[#fcefe3]">
        <Image
          src="/sanjeev-malik-hero.webp"
          alt=""
          fill
          sizes="128px"
          className="origin-[38%_22%] scale-[1.6] object-cover object-top"
        />
      </span>
      <span className="text-left leading-tight">
        <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-orange-deep sm:text-xs">Your local guide</span>
        <span className="mt-0.5 block font-display text-base text-navy sm:mt-1 sm:text-lg">
          <span className="sm:hidden">{site.agent}</span>
          <NameWithCredentials className="hidden sm:inline" />
        </span>
        <a href={site.phoneTel} className="mt-0.5 hidden text-sm sm:inline-block font-semibold text-slate underline decoration-slate/30 underline-offset-4 hover:decoration-slate">
          {site.phoneDisplay}
        </a>
      </span>
    </div>
  );
}

export function Portrait({
  priority = false,
  className = "",
}: {
  priority?: boolean;
  className?: string;
}) {
  return (
    <figure className={`overflow-hidden rounded-3xl border border-line bg-white shadow-sm ${className}`}>
      <Image
        src={site.portrait.src}
        alt={site.portrait.alt}
        width={site.portrait.width}
        height={site.portrait.height}
        priority={priority}
        sizes="(min-width: 1024px) 420px, 90vw"
        className="h-auto w-full"
      />
    </figure>
  );
}

export function WhyWorkWithMe({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <h3 className="text-3xl text-navy">Why Work With Me</h3>
      <ul className="mt-6 space-y-7">
        {whyWorkWithMe.map((item) => (
          <li key={item.title} className="flex gap-4">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#fcefe3] text-navy" aria-hidden="true">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <path d={item.icon} />
              </svg>
            </span>
            <div className="min-w-0">
              <h4 className="font-sans text-lg font-bold text-navy">{item.title}</h4>
              <p className="mt-1 text-base leading-relaxed text-slate">{item.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

const whyWorkWithMe = [
  {
    title: "Proven Experience & Recognition",
    icon: "M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12ZM8.2 13.3 7 21l5-3 5 3-1.2-7.7",
    text: "I've worked in real estate for more than 15 years and have earned eXp Realty's ICON Agent award five years in a row. I know the local market, I negotiate firmly on your behalf, and you get my personal attention from start to finish.",
  },
  {
    title: "A Record of Results",
    icon: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8",
    text: "With my team, I've helped more than 225 families buy or sell, for over $100 million in sales. We have a 4.9-star rating on Zillow from 150 team reviews, plus more than 160 reviews on Google.",
  },
  {
    title: "Real Estate & Mortgage Expertise",
    icon: "M3.5 10.5 12 4l8.5 6.5M5.5 9v11h13V9M12 11v6M14 12.2c-.4-.5-1-.8-1.8-.8-1 0-1.7.5-1.7 1.2 0 1.6 3.6.9 3.6 2.6 0 .7-.8 1.2-1.9 1.2-.8 0-1.5-.3-1.9-.8",
    text: "Because I'm licensed in both real estate and mortgage lending, I evaluate both the property and its financial implications. Whether you're buying, selling, investing, relocating or comparing loans, I guide you through the options, the costs and the decisions in front of you.",
  },
  {
    title: "Education That Makes a Difference",
    icon: "M2.5 9 12 4.5 21.5 9 12 13.5 2.5 9ZM6.5 11v5c0 1.4 2.5 3 5.5 3s5.5-1.6 5.5-3v-5M21.5 9v6",
    text: "My business and engineering background, including an MBA, engineering degrees and the GRI designation, provides a distinct advantage when evaluating a property's condition and potential, analyzing financial opportunities, negotiating contracts and managing complex transactions.",
  },
  {
    title: "Personalized Service",
    icon: "M4 5.5h16v10H9l-5 4v-14ZM8 9.5h8M8 12.5h5",
    text: "You should get clear answers, sound advice and my attention when you need it. I work with clients across Central Florida in English, Hindi, Punjabi and Urdu.",
  },
];

export function Tagline({
  tone = "navy",
  className = "",
  compact = false,
  accentClassName = "text-orange",
}: {
  tone?: "navy" | "light";
  className?: string;
  compact?: boolean;
  accentClassName?: string;
}) {
  const phrases = ["Buy Smarter", "Sell Stronger", "Move With Confidence"];
  const color = tone === "light" ? "text-white/90" : "text-navy";
  const tracking = compact ? "tracking-[0.08em] text-[0.68rem]" : "tracking-[0.14em] text-xs sm:text-sm";
  return (
    <p className={`font-semibold uppercase ${tracking} ${color} ${className}`}>
      {phrases.map((phrase, index) => (
        <span key={phrase}>
          {phrase}
          <span className={accentClassName}>{index < phrases.length - 1 ? ". " : "."}</span>
        </span>
      ))}
    </p>
  );
}

export function IconAgentBadge({
  className = "",
  size = 160,
}: {
  className?: string;
  size?: number;
}) {
  const display = Math.min(size, site.iconAgent.width);
  return (
    <Image
      src={site.iconAgent.src}
      alt={site.iconAgent.alt}
      width={site.iconAgent.width}
      height={site.iconAgent.height}
      sizes={`${display}px`}
      style={{ width: display, height: display }}
      className={`shrink-0 object-contain ${className}`}
    />
  );
}

export function PhotoSlot({
  label,
  className = "",
  children,
}: {
  label: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <figure className={`relative overflow-hidden rounded-3xl border border-line ${className}`}>
      <div className="absolute inset-0" aria-hidden="true">
        {children}
      </div>
      <figcaption className="relative flex min-h-56 items-end p-4 sm:min-h-72 sm:p-6">
        <span className="rounded-full bg-white/95 px-3 py-1.5 text-sm font-semibold text-navy shadow-sm">
          Photo placeholder · {label}
        </span>
      </figcaption>
    </figure>
  );
}

export function EqualHousing({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg viewBox="0 0 64 64" className="h-9 w-9" role="img" aria-label="Equal Housing Opportunity">
        <path
          d="M8 30 32 8l24 22v26H8V30z"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path d="M20 36h24M20 46h24" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <span>Equal Housing Opportunity</span>
    </span>
  );
}

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  const external = href.startsWith("http");
  if (external) {
    return (
      <a href={href} rel="noopener" className="font-semibold text-navy underline decoration-orange/70 underline-offset-4">
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className="font-semibold text-navy underline decoration-orange/70 underline-offset-4">
      {children}
    </Link>
  );
}
