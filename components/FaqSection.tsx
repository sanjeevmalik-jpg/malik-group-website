import { EmailAddress, JsonLd, PhoneWithText } from "@/components/ui";
import type { FaqItem } from "@/lib/seo";
import { faqPageSchema } from "@/lib/schema";
import { site } from "@/lib/site";

function AnswerText({ text }: { text: string }) {
  const phone = site.phoneDisplay.replace(/[()]/g, "\\$&");
  const email = site.email.replace(/[.]/g, "\\.");
  const parts = text.split(new RegExp(`(https://[^\\s]+|${phone}|${email})`, "g"));
  return (
    <>
      {parts.map((part, index) => {
        if (part === site.phoneDisplay) return <PhoneWithText key={index} />;
        if (part === site.email) return <EmailAddress key={index} />;
        if (!part.startsWith("https://")) return <span key={index}>{part}</span>;
        const href = part.replace(/[.,)]+$/, "");
        const trailing = part.slice(href.length);
        return (
          <span key={index}>
            <a href={href} rel="noopener" className="font-semibold text-navy underline decoration-orange/70 underline-offset-4">
              {href}
            </a>
            {trailing}
          </span>
        );
      })}
    </>
  );
}

export function FaqSection({ items, heading = "Questions people ask" }: { items: FaqItem[]; heading?: string }) {
  return (
    <section className="mt-14">
      <JsonLd data={faqPageSchema(items)} />
      <h2 className="text-3xl text-navy">{heading}</h2>
      <div className="mt-6 grid gap-3">
        {items.map((item) => (
          <details key={item.question} className="faq-item group rounded-3xl border border-line bg-white open:border-orange/40">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 p-5 sm:px-6 [&::-webkit-details-marker]:hidden">
              <h3 className="text-xl text-navy">{item.question}</h3>
              <span
                aria-hidden="true"
                className="relative h-8 w-8 shrink-0 rounded-full border border-line text-navy transition-colors group-open:border-orange group-open:bg-orange group-open:text-white"
              >
                <span className="absolute left-1/2 top-1/2 h-0.5 w-3 -translate-x-1/2 -translate-y-1/2 rounded bg-current" />
                <span className="absolute left-1/2 top-1/2 h-3 w-0.5 -translate-x-1/2 -translate-y-1/2 rounded bg-current transition-transform group-open:scale-y-0 motion-reduce:transition-none" />
              </span>
            </summary>
            <p className="px-5 pb-5 leading-relaxed text-slate sm:px-6 sm:pb-6">
              <AnswerText text={item.answer} />
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
