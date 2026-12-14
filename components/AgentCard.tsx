import Image from "next/image";
import { NameWithCredentials } from "@/components/ui";
import { mortgage, site } from "@/lib/site";

function Icon({ d }: { d: string }) {
  return (
    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10" aria-hidden="true">
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d={d} />
      </svg>
    </span>
  );
}

const phonePath =
  "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z";
const mailPath = "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm18 2-10 7L2 6";

export function AgentCard() {
  const link = "inline-flex min-h-11 items-center gap-3 whitespace-nowrap font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white";
  return (
    <div className="mx-auto w-full max-w-md overflow-hidden rounded-3xl bg-navy shadow-xl shadow-navy/20">
      {/* Studio-style grey backdrop. The photo's white background is multiplied into it, so only the white turns grey. */}
      <div className="bg-[radial-gradient(ellipse_at_50%_35%,#f4f5f7_0%,#e3e6ea_55%,#c9ced5_100%)]">
        <Image
          src={site.portrait.src}
          alt={site.portrait.alt}
          width={site.portrait.width}
          height={site.portrait.height}
          priority
          sizes="(min-width: 1024px) 448px, 90vw"
          className="h-auto w-full mix-blend-multiply"
        />
      </div>
      <div className="px-5 pb-6 pt-5 text-center text-white sm:px-6">
        <p className="font-display text-3xl leading-tight text-white">
          <NameWithCredentials credentialsClassName="text-white/80" />
        </p>
        <p className="mt-1 text-white/80">Broker Associate, eXp Realty</p>
        <p className="mt-1 text-white/80">Mortgage Loan Originator, {mortgage.company}</p>
        <p className="mt-1 text-sm text-white/70">
          <a href={mortgage.originatorNmlsUrl} target="_blank" rel="noopener noreferrer" className="underline decoration-white/40 underline-offset-4 hover:decoration-white">
            NMLS #{mortgage.originatorNmls}
          </a>{" "}
          <span aria-hidden="true">·</span> Florida License #{mortgage.floridaLicense}
        </p>
        <ul className="mx-auto mt-3 grid w-fit justify-items-start">
          <li>
            <a href={site.phoneTel} aria-label={`Call ${site.phoneDisplay}`} className={link}>
              <Icon d={phonePath} />
              {site.phoneDisplay}
            </a>
          </li>
          <li>
            <a href={`mailto:${site.email}`} aria-label={`Email ${site.email}`} className={link}>
              <Icon d={mailPath} />
              {site.email}
            </a>
          </li>
        </ul>
        <p className="mt-5 border-t border-white/20 pt-4 text-center font-display text-lg italic text-white/90">
          Experience{" "}
          <span aria-hidden="true" className="text-orange">•</span> Integrity{" "}
          <span aria-hidden="true" className="text-orange">•</span> Results
        </p>
      </div>
    </div>
  );
}
