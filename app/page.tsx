import Image from "next/image";
import Link from "next/link";
import { FaqSection } from "@/components/FaqSection";
import { MortgageApplyButton } from "@/components/MortgageApply";
import { StarRating } from "@/components/StarRating";
import { HeroBackground } from "@/components/HeroBackground";
import { RelatedPages } from "@/components/RelatedPages";
import { AgentCard } from "@/components/AgentCard";
import { CredibilityStrip } from "@/components/CredibilityStrip";
import { Testimonials } from "@/components/Testimonials";
import { CommitmentBanner, IconAgentBanner } from "@/components/IconAgentBanner";
import { ConsultationCta, Container, EmailAddress, PhoneWithText, WhyWorkWithMe } from "@/components/ui";
import { CommunityImage } from "@/components/CommunityImage";
import { ScrollReveal } from "@/components/Motion";
import { communities } from "@/lib/communities";
import { zillowRating, zillowReviewCount } from "@/lib/reviews";
import { homeFaqs, pageMeta } from "@/lib/seo";
import { CAREER_START_YEAR, mortgage, site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Orlando & Lake Mary Realtor | Sanjeev Malik",
  description:
    "Buy or sell in Orlando, Lake Mary, Sanford, and Central Florida with Sanjeev Malik, eXp Realty. English, Hindi, Punjabi, and Urdu. Call (321) 297-3009.",
  path: "/",
  absolute: true,
});

const heroHighlights = [
  {
    label: "languages",
    lines: ["English", "Hindi", "Punjabi", "Urdu"],
    icon: "M4 5h9v7H8l-3 2.5V12H4zM13 9h7v7h-1v2.5L16 16h-3a1 1 0 0 1-1-1M6.5 8.5h4",
  },
  {
    label: "icon",
    lines: ["5x Consecutive", "eXp ICON Agent"],
    icon: "M12 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2.8 1 2 2.2.3-1.6 1.5.4 2.2-2-1-2 1 .4-2.2-1.6-1.5 2.2-.3ZM8.5 12.5 7 21l5-2.5 5 2.5-1.5-8.5",
  },
  {
    label: "education",
    lines: ["MBA,", "Master’s in Engineering,", "GRI (2016)"],
    icon: "M2.5 9 12 4.5 21.5 9 12 13.5ZM6.5 11v4.5c0 1.5 2.5 3 5.5 3s5.5-1.5 5.5-3V11M21.5 9v5",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy text-white">
        <HeroBackground />
        <Container className="relative z-10 pt-[16vh] lg:pt-20">
          <div className="max-w-2xl pb-8 lg:max-w-[56%] lg:pb-20 xl:max-w-2xl">
            <p className="text-sm font-semibold tracking-[0.12em] text-[#ffb070] [text-shadow:0_2px_18px_rgba(16,36,63,0.55)]">
              CENTRAL FLORIDA REAL ESTATE | eXp REALTY
            </p>
            <h1 className="mt-3 text-4xl leading-[1.15] text-white [text-shadow:0_2px_18px_rgba(16,36,63,0.55)] sm:text-5xl lg:text-[3.4rem] xl:text-6xl">
              <span className="block">Local Expertise.</span>
              <span className="block">Proven Results.</span>
              <span className="block text-[#ffb070]">Personalized Service.</span>
            </h1>
            <p className="mt-5 text-xl font-semibold text-white [text-shadow:0_2px_18px_rgba(16,36,63,0.55)]">Calling Central Florida Home Since 1999</p>
            <p className="mt-3 max-w-xl text-lg leading-relaxed text-white [text-shadow:0_2px_18px_rgba(16,36,63,0.55)]">
              Whether you’re buying, selling, investing, or relocating, I bring experience, market knowledge, and a personal commitment to helping
              you make the right real estate decisions.
            </p>
            <ul className="mt-6 grid max-w-xl grid-cols-1 gap-4 text-sm font-semibold leading-snug text-white [text-shadow:0_2px_18px_rgba(16,36,63,0.6)] sm:grid-cols-3">
              {heroHighlights.map((item) => (
                <li key={item.label} className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center text-[#ffb070]" aria-hidden="true">
                    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d={item.icon} />
                    </svg>
                  </span>
                  <span>
                    {item.lines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={site.searchUrl}
                rel="noopener"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-orange px-6 text-base font-semibold text-white shadow-lg transition hover:bg-orange-deep"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3.5 11 12 4l8.5 7M6 9.5V20h12V9.5M10 20v-5h4v5" />
                </svg>
                Search Homes
              </a>
              <a
                href={site.valuationUrl}
                rel="noopener"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/80 bg-white/10 px-6 text-base font-semibold text-white transition hover:bg-white/20"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 3.5h12a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-15a1 1 0 0 1 1-1ZM8 7h8v3H8zM8.5 14h.01M12 14h.01M15.5 14h.01M8.5 17.5h.01M12 17.5h.01M15.5 17.5h.01" />
                </svg>
                What’s My Home Worth?
              </a>
            </div>
            <a
              href="#reviews"
              className="mt-6 inline-flex max-w-xl flex-wrap items-center gap-x-2 gap-y-1 text-sm font-semibold text-white [text-shadow:0_2px_18px_rgba(16,36,63,0.6)]"
            >
              <StarRating rating={zillowRating} color="#ffd56a" sizeClass="h-4 w-4" label={`${zillowRating} out of 5 stars on Zillow`} />
              <span>
                {zillowRating}/5 on Zillow ({zillowReviewCount} Reviews)
              </span>
              <span aria-hidden="true">|</span>
              <span>160+ Google Reviews</span>
            </a>
          </div>
          {/* On phones the portrait sits under the text. On laptops it fills the hero's full height: the top of the head
              lines up with the "Central Florida Real Estate" line and the body runs down to the bottom edge. */}
          <div className="relative mx-auto w-full max-w-[300px] sm:max-w-[360px] lg:absolute lg:bottom-0 lg:right-8 lg:top-20 lg:mx-0 lg:w-auto lg:max-w-none">
            <div
              className="absolute inset-x-[6%] bottom-0 top-[12%] rounded-t-full bg-[radial-gradient(ellipse_at_50%_40%,rgba(255,255,255,0.16)_0%,rgba(255,255,255,0.05)_55%,rgba(255,255,255,0)_75%)]"
              aria-hidden="true"
            />
            <Image
              src="/sanjeev-malik-portrait.webp"
              alt="Sanjeev Malik, Broker Associate with eXp Realty"
              width={880}
              height={1181}
              priority
              sizes="(min-width: 1024px) 620px, (min-width: 640px) 360px, 300px"
              className="relative block h-auto w-full drop-shadow-[0_18px_36px_rgba(0,0,0,0.35)] lg:h-full lg:w-auto lg:max-w-[40vw] lg:object-contain lg:object-bottom xl:max-w-[46vw]"
            />
          </div>
        </Container>
      </section>

      <CredibilityStrip />

      <section id="about-sanjeev" className="border-t border-line bg-white">
        <Container className="py-16 lg:py-20">
          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
            <div data-reveal>
              <AgentCard />
            </div>
            <div data-reveal style={{ "--reveal-delay": "0.08s" } as React.CSSProperties} className="min-w-0 text-slate">
              <h2 className="text-3xl text-navy sm:text-4xl">About Sanjeev Malik</h2>
              <p className="mt-4 text-lg leading-[1.7]">
                Sanjeev Malik, MBA, GRI, is a Broker Associate with eXp Realty LLC. He has been a Realtor since {CAREER_START_YEAR} and has lived in Central Florida since 1999. He works in English, Hindi, Punjabi, and Urdu.
              </p>
              <WhyWorkWithMe className="mt-10" />
            </div>
          </div>
          <IconAgentBanner className="mt-14" />
          <div data-reveal className="mt-14 text-lg text-slate">
            <CommitmentBanner />
            <ConsultationCta centered className="mt-5" />
          </div>
        </Container>
      </section>

      <Testimonials />

      {/* Home financing: points to the mortgage calculator and the online application. */}
      <section aria-labelledby="home-financing" className="bg-white pt-14 sm:pt-16">
        <Container>
          <div data-reveal className="grid items-stretch gap-6 rounded-3xl border border-line bg-cream p-5 sm:p-7 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:gap-8">
            <div className="flex flex-col justify-center">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#a35f2a]">Home financing</p>
              <h2 id="home-financing" className="mt-2 text-3xl leading-tight text-navy sm:text-4xl">The right home, and a loan that fits it.</h2>
              <p className="mt-3 text-lg leading-relaxed text-slate">
                Use the calculator to see what a home would cost you each month. When you&apos;re ready, you can apply online, and I&apos;ll go over the loan
                options with you.
              </p>
              <div className="mt-6 grid gap-3">
                <Link
                  href="/mortgage#calculator"
                  className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-line bg-white px-6 font-semibold text-navy transition hover:border-navy/40"
                >
                  Mortgage calculator
                </Link>
                <MortgageApplyButton location="home_financing">Apply for a mortgage</MortgageApplyButton>
              </div>
              <div className="mt-5 space-y-1.5 text-sm text-slate">
                <p>{mortgage.originator} | Mortgage Loan Originator</p>
                <p>
                  NMLS #{mortgage.originatorNmls} | FL License #{mortgage.floridaLicense}
                </p>
                <p>
                  {mortgage.company} | NMLS #{mortgage.companyNmls}
                </p>
              </div>
            </div>
            <div className="relative aspect-[3/2] overflow-hidden rounded-2xl md:aspect-auto md:min-h-[300px]">
              <Image
                src="/home-financing-meeting.webp"
                alt="Sanjeev Malik at his desk going over loan paperwork with a couple"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover object-[60%_center]"
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <Container>
          <h2 data-reveal className="text-3xl text-navy sm:text-4xl">Buy, sell, or move here</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {[
              {
                href: "/buy",
                title: "Buy",
                text: "Search current homes and work through showings, the offer, and closing with someone who has been in Central Florida since 1999.",
                link: "How buying a home works",
                icon: "M3 10.5 12 3l9 7.5M5.5 8.5V21h13V8.5M9.5 21v-6h5v6",
              },
              {
                href: "/sell",
                title: "Sell",
                text: "Start with a home value, then a clear pricing conversation and a plan through closing. No promised sale price.",
                link: "How selling a home works",
                icon: "M4 21V4M4 5h14l-3 4 3 4H4",
              },
              {
                href: "/relocation",
                title: "Relocate",
                text: "Compare Lake Mary, Sanford, Oviedo, Deltona, and the other communities Sanjeev serves before you spend a weekend driving.",
                link: "Relocation help in Orlando",
                icon: "M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21ZM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
              },
            ].map((card, i) => (
              <Link
                key={card.href}
                href={card.href}
                data-reveal
                style={{ "--reveal-delay": `${i * 0.08}s` } as React.CSSProperties}
                className="group flex flex-col rounded-3xl border border-line bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-orange/40 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fcefe3] text-orange-deep" aria-hidden="true">
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d={card.icon} />
                  </svg>
                </span>
                <h3 className="mt-4 text-2xl text-navy">{card.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-slate">{card.text}</p>
                <span className="mt-5 text-sm font-semibold text-orange-deep">
                  {card.link}
                  <span aria-hidden="true" className="ml-1 inline-block transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none">→</span>
                </span>
              </Link>
            ))}
          </div>
          <p className="mt-6">
            <Link href="/mortgage#calculator" className="font-semibold text-navy underline decoration-orange/70 underline-offset-4">
              Estimate a monthly payment
            </Link>
            <span className="mx-2 text-slate">·</span>
            <Link href="/blog" className="font-semibold text-navy underline decoration-orange/70 underline-offset-4">
              Read the market notes
            </Link>
          </p>
        </Container>
      </section>

      <section className="py-14 sm:py-16">
        <Container>
          <div data-reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl text-navy sm:text-4xl">Communities</h2>
              <p className="mt-3 max-w-2xl text-slate">
                Short, neutral notes on where each city sits, how people get around, and the kinds of homes that are typical. Every community is open to every buyer.
              </p>
            </div>
            <Link href="/communities" className="font-semibold text-navy underline decoration-orange/70 underline-offset-4">
              All communities
            </Link>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {communities.map((community, i) => (
              <li key={community.slug} data-reveal style={{ "--reveal-delay": `${(i % 3) * 0.08}s` } as React.CSSProperties}>
                <Link
                  href={`/communities/${community.slug}`}
                  className="group block overflow-hidden rounded-3xl border border-line bg-white transition-shadow duration-200 hover:shadow-lg motion-reduce:transition-none"
                >
                  <CommunityImage
                    community={community}
                    imageClassName="transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                  <div className="p-5">
                    <h3 className="text-2xl text-navy">{community.name}</h3>
                    <p className="mt-1 text-sm text-muted">{community.county}</p>
                    <p className="mt-3 text-sm font-semibold text-orange-deep">
                      View guide
                      <span aria-hidden="true" className="ml-1 inline-block transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none">→</span>
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div
            data-reveal
            className="grid gap-8 rounded-3xl border border-orange/40 bg-[#fff8f3] p-7 sm:p-9 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-center lg:gap-12 lg:p-12"
          >
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange-deep">Languages</p>
              <h2 className="mt-3 text-3xl text-navy sm:text-4xl">An Indian realtor in Orlando and Central Florida</h2>
              <p className="mt-4 max-w-xl leading-relaxed text-slate">
                Sanjeev works in English, Hindi, Punjabi, and Urdu. He has called Central Florida home since 1999 and welcomes clients of every background.
              </p>
              <Link href="/indian-realtor-orlando" className="mt-6 inline-flex min-h-11 items-center font-semibold text-navy underline decoration-orange underline-offset-4">
                Hindi, Punjabi, and Urdu speaking realtor
              </Link>
            </div>
            <div className="lg:border-l lg:border-orange/30 lg:pl-12">
              <p className="text-sm font-semibold text-navy">Talk with Sanjeev in</p>
              <ul className="mt-3 flex flex-wrap gap-2" aria-label="Languages Sanjeev speaks">
                {site.languages.map((language) => (
                  <li key={language} className="rounded-full border border-orange/40 bg-white px-4 py-1.5 font-semibold text-navy">
                    {language}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col">
                <a
                  href={site.phoneTel}
                  aria-label={`Call ${site.phoneDisplay}`}
                  className="inline-flex min-h-11 items-center justify-center rounded-full bg-navy px-5 font-semibold text-white transition-colors hover:bg-navy-deep"
                >
                  Call {site.phoneDisplay}
                </a>
                <a
                  href={site.smsTel}
                  aria-label={`Text ${site.phoneDisplay}`}
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-navy/30 bg-white px-5 font-semibold text-navy transition-colors hover:border-navy"
                >
                  Text {site.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-navy py-14 text-white sm:py-16">
        <Container>
          <h2 className="text-3xl text-white sm:text-4xl">Talk with Sanjeev</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/85">
            Call or text <PhoneWithText tone="light" />, or email <EmailAddress tone="light" />. He is a Broker Associate with eXp Realty LLC, license {site.license}.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a href={site.phoneTel} aria-label={`Call ${site.phoneDisplay}`} className="inline-flex min-h-11 items-center justify-center rounded-full bg-white px-5 font-semibold text-navy">
              Call {site.phoneDisplay}
            </a>
            <a href={site.smsTel} aria-label={`Text ${site.phoneDisplay}`} className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/30 px-5 font-semibold text-white">
              Text {site.phoneDisplay}
            </a>
            <Link href="/contact" className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/30 px-5 font-semibold text-white">
              Contact form
            </Link>
          </div>
        </Container>
      </section>
      <Container className="pb-16">
        <ScrollReveal />
        <FaqSection items={homeFaqs()} />
        <RelatedPages />
      </Container>
    </>
  );
}
