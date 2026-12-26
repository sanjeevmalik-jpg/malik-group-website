import Image from "next/image";
import Link from "next/link";
import { FaqSection } from "@/components/FaqSection";
import { HomeFinancing } from "@/components/HomeFinancing";
import { HeroBackground } from "@/components/HeroBackground";
import { RelatedPages } from "@/components/RelatedPages";
import { AgentCard } from "@/components/AgentCard";
import { CredibilityStrip } from "@/components/CredibilityStrip";
import { Testimonials } from "@/components/Testimonials";
import { CommitmentBanner } from "@/components/IconAgentBanner";
import { ConsultationCta, Container, EmailAddress, PhoneWithText, WhyWorkWithMe } from "@/components/ui";
import { CommunityImage } from "@/components/CommunityImage";
import { ScrollReveal } from "@/components/Motion";
import { communities } from "@/lib/communities";
import { formatBlogDate, publishedPosts, readingMinutes } from "@/data/blog-posts";
import { zillowRating } from "@/lib/reviews";
import { homeFaqs, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

// Rebuild every five minutes at most, so a scheduled post appears soon after 7:00 AM Eastern.
export const revalidate = 300;

export const metadata = pageMeta({
  title: "Central Florida Realtor | Orlando & Lake Mary | Sanjeev Malik",
  description:
    "Buy, sell or invest in Central Florida with Sanjeev Malik, eXp Realty Broker Associate and five-time consecutive ICON Agent. Explore homes, communities and mortgage options.",
  path: "/",
  absolute: true,
});

// Six communities featured on the homepage; the Communities page lists all of them.
const featuredSlugs = ["lake-mary", "sanford", "longwood", "oviedo", "winter-springs", "orlando"];
const featuredCommunities = featuredSlugs.flatMap((slug) => communities.filter((c) => c.slug === slug));

export default function HomePage() {
  // Newest three blog articles for the Latest Market Insights section.
  const latestPosts = publishedPosts().slice(0, 3);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy text-white">
        <HeroBackground />
        <Container className="relative z-10 pt-[16vh] lg:pt-20">
          <div className="max-w-2xl pb-8 lg:max-w-[56%] lg:pb-20 xl:max-w-2xl">
            {/* The location line is part of the H1 so search engines read "Central Florida Real Estate" as the page's main heading. */}
            <h1 className="text-4xl leading-[1.15] text-white [text-shadow:0_2px_18px_rgba(16,36,63,0.55)] sm:text-5xl lg:text-[3.4rem] xl:text-6xl">
              <span className="mb-3 block font-sans text-sm font-semibold leading-normal tracking-[0.12em] text-[#ffb070]">
                <span className="uppercase">Central Florida Real Estate</span> <span aria-hidden="true">|</span> eXp <span className="uppercase">Realty</span>
              </span>{" "}
              <span className="block">Local Expertise.</span>{" "}
              <span className="block">Proven Results.</span>{" "}
              <span className="block text-[#ffb070]">Personalized Service.</span>
            </h1>
            <p className="mt-5 text-xl font-semibold text-white [text-shadow:0_2px_18px_rgba(16,36,63,0.55)]">Rooted in Central Florida Since 1999</p>
            <p className="mt-3 max-w-xl text-lg leading-relaxed text-white [text-shadow:0_2px_18px_rgba(16,36,63,0.55)]">
              Helping you buy, sell, invest and relocate with confidence through local expertise, strong negotiation skills and personalized
              guidance.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={site.searchUrl}
                rel="noopener"
                className="inline-flex min-h-12 items-center justify-center rounded-xl bg-white px-6 text-base font-semibold text-navy shadow-lg transition hover:bg-cream"
              >
                Search Homes
              </a>
              <a
                href={site.valuationUrl}
                rel="noopener"
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/80 bg-white/5 px-6 text-base font-semibold text-white transition hover:bg-white/15"
              >
                What’s My Home Worth?
              </a>
            </div>
            <p className="mt-5 text-sm font-semibold text-white [text-shadow:0_2px_18px_rgba(16,36,63,0.6)]">
              English <span aria-hidden="true">•</span> Hindi <span aria-hidden="true">•</span> Punjabi <span aria-hidden="true">•</span> Urdu
            </p>
            <a
              href="#reviews"
              className="mt-3 inline-flex min-h-11 flex-wrap items-center gap-x-2 text-sm font-semibold text-white [text-shadow:0_2px_18px_rgba(16,36,63,0.6)] hover:underline"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#ffd56a]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
                <path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8L12 3Z" />
              </svg>
              <span>
                {zillowRating}/5 Zillow <span aria-hidden="true">·</span> 160+ Google Reviews
              </span>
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
              <p className="mt-2 font-semibold text-[#a35f2a]">Real Estate Expertise. Mortgage Knowledge. Personalized Guidance.</p>
              <p className="mt-4 text-lg leading-[1.7]">
                I have called Central Florida home since 1999. I&apos;m a Broker Associate with eXp Realty and a licensed Mortgage Loan Originator with
                NEXA Mortgage, so I can help you evaluate the property, assess its value and understand your home financing options.
              </p>
              <WhyWorkWithMe className="mt-10" />
            </div>
          </div>
          <div data-reveal className="mt-14 text-lg text-slate">
            <CommitmentBanner />
            <ConsultationCta centered className="mt-5" />
          </div>
        </Container>
      </section>

      {/* Services sit on a full-width peach band so they read as a separate block. */}
      <section className="border-y border-orange/25 bg-[#fcefe3] py-14 sm:py-16">
        <Container>
          <h2 data-reveal className="text-3xl text-navy sm:text-4xl">How Can I Help You?</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                href: "/buy",
                title: "Buy a Home",
                text: "Find a home that fits your lifestyle, your budget and your long-term plans.",
                link: "Explore Buying",
                image: "/buy-family-welcome.jpg",
              },
              {
                href: "/sell",
                title: "Sell a Home",
                text: "Smart pricing, strong marketing and firm negotiating to get your home sold.",
                link: "Explore Selling",
                image: "/sell-family-welcome.jpg",
              },
              {
                href: "/relocation",
                title: "Relocate",
                text: "Get to know Central Florida's cities and neighborhoods before you make the move.",
                link: "Explore Relocation",
                image: "/relocation-family-welcome.jpg",
              },
              {
                href: "/investing",
                title: "Investment Properties",
                text: "Rental and investment property, looked at with an engineer's eye and a lender's view of the numbers.",
                link: "Explore Investing",
                image: null,
              },
            ].map((card, i) => (
              <Link
                key={card.href}
                href={card.href}
                data-reveal
                style={{ "--reveal-delay": `${i * 0.08}s` } as React.CSSProperties}
                className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:border-orange/40 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <span className="relative block aspect-[3/2] overflow-hidden bg-navy">
                  {card.image ? (
                    <Image
                      src={card.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 270px, (min-width: 640px) 45vw, 90vw"
                      className="object-cover transition duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
                    />
                  ) : (
                    <span className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_30%_20%,#2a4f80_0%,#1a365d_55%,#10243f_100%)]" aria-hidden="true">
                      <svg viewBox="0 0 64 48" className="h-24 w-32 text-[#f0b27a]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 42h52" opacity="0.5" />
                        <path d="M10 42V30l8-6 8 6v12M15 42v-6h6v6" />
                        <path d="M30 42V24l9-7 9 7v18M35 42v-7h8v7" />
                        <path d="M10 20l12-8 9 5 17-11" stroke="#fff" />
                        <path d="M41 6h7v7" stroke="#fff" />
                      </svg>
                    </span>
                  )}
                </span>
                <span className="flex flex-1 flex-col p-5">
                  <h3 className="font-sans text-xl font-semibold text-navy">{card.title}</h3>
                  <span className="mt-2 flex-1 leading-relaxed text-slate">{card.text}</span>
                  <span className="mt-4 font-semibold text-[#a35f2a]">
                    {card.link}
                    <span aria-hidden="true" className="ml-1 inline-block transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none">→</span>
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Home financing: points to the mortgage calculator and the online application. */}
      <section aria-labelledby="home-financing" className="border-y border-navy/15 bg-[#eef2f7] py-14 sm:py-16">
        <Container>
          <div data-reveal>
            <HomeFinancing location="home_financing" showQr={false} showEyebrow={false} />
          </div>
        </Container>
      </section>

      <Testimonials />

      <section className="py-14 sm:py-16">
        <Container>
          <h2 data-reveal className="text-3xl text-navy sm:text-4xl">
            Explore Central Florida Communities
          </h2>
          <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 lg:grid-cols-3 lg:gap-x-5">
            {featuredCommunities.map((community, i) => (
              <li key={community.slug} data-reveal style={{ "--reveal-delay": `${(i % 3) * 0.08}s` } as React.CSSProperties}>
                <Link href={`/communities/${community.slug}`} className="group block">
                  <span className="block overflow-hidden rounded-2xl">
                    <CommunityImage
                      community={community}
                      sizes="(min-width: 1024px) 360px, 50vw"
                      imageClassName="transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  </span>
                  <span className="mt-2 block font-sans text-lg font-semibold text-navy group-hover:text-orange-deep">{community.name}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/communities"
            className="mt-8 flex min-h-12 w-full items-center justify-center rounded-full border border-navy/20 bg-white px-5 font-semibold text-navy transition hover:border-navy/40 hover:bg-sand"
          >
            Explore All Communities
          </Link>
        </Container>
      </section>

      {/* Latest Market Insights: the three newest blog articles. */}
      <section aria-labelledby="market-insights" className="border-t border-line bg-[#fbf8f4] py-14 sm:py-16">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="market-insights" data-reveal className="text-3xl text-navy sm:text-4xl">
              Latest articles
            </h2>
            <Link href="/blog" className="font-semibold text-[#a35f2a] underline-offset-4 hover:underline">
              View all articles <span aria-hidden="true">→</span>
            </Link>
          </div>
          <ul className={`mt-8 grid gap-5 ${latestPosts.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
            {latestPosts.map((post, i) => (
              <li key={post.slug} data-reveal style={{ "--reveal-delay": `${i * 0.08}s` } as React.CSSProperties}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-line bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-orange/40 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-orange-deep">{post.category}</span>
                  <h3 className="mt-3 font-sans text-xl font-semibold leading-snug text-navy group-hover:text-orange-deep">{post.title}</h3>
                  <span className="mt-2 text-sm text-slate">
                    {formatBlogDate(post.date)} · {readingMinutes(post)} min read
                  </span>
                  <span className="mt-3 line-clamp-4 flex-1 leading-relaxed text-slate">{post.summary}</span>
                  <span className="mt-4 font-semibold text-[#a35f2a]">
                    Read the article
                    <span aria-hidden="true" className="ml-1 inline-block transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none">→</span>
                  </span>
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
              <h2 className="mt-3 text-3xl text-navy sm:text-4xl">Local Expertise. In Your Language.</h2>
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
              Call
            </a>
            <a href={site.smsTel} aria-label={`Text ${site.phoneDisplay}`} className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/30 px-5 font-semibold text-white">
              Text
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
