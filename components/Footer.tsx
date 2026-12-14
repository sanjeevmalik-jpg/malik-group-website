import Link from "next/link";
import { communities } from "@/lib/communities";
import { mortgage, nav, site } from "@/lib/site";
import { BrandLogo } from "@/components/BrandLogo";
import { SocialLinks } from "@/components/SocialLinks";
import { EmailAddress, EqualHousing, PhoneWithText, Tagline } from "@/components/ui";

export function Footer() {
  return (
    <footer className="mt-auto bg-navy-deep text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" aria-label="Sanjeev Malik Real Estate home" className="inline-flex rounded-2xl bg-white px-4 pb-3 pt-2.5">
            <BrandLogo showBrokerage={false} />
          </Link>
          <div className="mt-2">
            <Tagline tone="light" compact />
          </div>
          <SocialLinks className="mt-4 text-white" />
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-orange">Explore</h2>
          <ul className="mt-4 grid gap-2 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                {item.href.startsWith("http") ? (
                  <a href={item.href} rel="noopener" className="text-white/90 hover:text-white">
                    {item.label}
                  </a>
                ) : (
                  <Link href={item.href} className="text-white/90 hover:text-white">
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
            <li>
              <Link href="/indian-realtor-orlando" className="text-white/90 hover:text-white">
                Indian realtor in Orlando
              </Link>
            </li>
            <li>
              <Link href="/mortgage" className="text-white/90 hover:text-white">
                Mortgage calculator and application
              </Link>
            </li>
            <li>
              <Link href="/photo-credits" className="text-white/90 hover:text-white">
                Photo credits
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-orange">Service areas</h2>
          <ul className="mt-4 grid gap-2 text-sm">
            {communities.map((community) => (
              <li key={community.slug}>
                <Link href={`/communities/${community.slug}`} className="text-white/90 hover:text-white">
                  {community.name}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-white/75">{site.counties.join(", ")} counties</p>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-orange">Contact</h2>
          <ul className="mt-4 grid gap-2 text-sm">
            <li>
              <PhoneWithText tone="light" />
            </li>
            <li>
              <EmailAddress tone="light" />
            </li>
          </ul>
          <p className="mt-4 text-sm leading-relaxed text-white/80">
            Languages: {site.languages.join(", ")}
          </p>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-5 pb-10 sm:px-8">
        <Credentials />
      </div>
      <div className="border-t border-white/15">
        <p className="mx-auto max-w-6xl px-5 py-4 text-xs leading-relaxed text-white/70 sm:px-8">
          © {new Date().getFullYear()} {site.name}. {site.disclosure} Florida real estate license {site.license}.
        </p>
      </div>
    </footer>
  );
}

// Real estate and mortgage credentials side by side, so each licence sits with the company it belongs to.
function Credentials() {
  const label = "text-sm font-semibold uppercase tracking-[0.14em] text-[#f0b27a]";
  const role = "mt-2 font-semibold text-white";
  const line = "text-sm leading-relaxed text-white/85";
  const link = "underline decoration-white/40 underline-offset-4 hover:decoration-white";
  return (
    <section aria-labelledby="footer-credentials" className="rounded-2xl border border-white/10 bg-navy px-5 py-6 sm:px-8 sm:py-7">
      <h2 id="footer-credentials" className="font-sans text-xl font-semibold text-white">
        Sanjeev Malik, MBA, MS, GRI
      </h2>
      <div className="mt-5 grid gap-6 border-t border-white/15 pt-5 sm:grid-cols-2 sm:gap-10">
        <div>
          <p className={label}>Real Estate</p>
          <p className={role}>Broker Associate</p>
          <p className={`mt-1 ${line}`}>{site.brokerage}</p>
          <p className={line}>FL License #{site.license}</p>
          <p className={line}>5× Consecutive ICON Agent</p>
        </div>
        <div>
          <p className={label}>Mortgage</p>
          <p className={role}>Mortgage Loan Originator</p>
          <p className={`mt-1 ${line}`}>{mortgage.company}</p>
          <p className={line}>
            <a href={mortgage.originatorNmlsUrl} target="_blank" rel="noopener noreferrer" className={link}>
              NMLS #{mortgage.originatorNmls}
            </a>
          </p>
          <p className={line}>FL License #{mortgage.floridaLicense}</p>
          <p className={line}>
            <a href={mortgage.companyNmlsUrl} target="_blank" rel="noopener noreferrer" className={link}>
              Company NMLS #{mortgage.companyNmls}
            </a>
          </p>
        </div>
      </div>
      <div className="mt-5 flex flex-col gap-3 border-t border-white/15 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className={line}>Clients are free to choose their own real estate and mortgage service providers.</p>
        <EqualHousing className="shrink-0 text-sm text-white" />
      </div>
    </section>
  );
}
