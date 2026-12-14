import { Container } from "@/components/ui";

/** Icon paths, drawn on a 24x24 grid with a 1.7 stroke. */
const icons = {
  house: "M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1v-9.5Z",
  key: "M15 4.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9ZM11.8 12.2 4.5 19.5M6.5 17.5l2 2M9 15l1.5 1.5M16.5 7.5h.01",
  shield: "M12 3.5 5 6v5.5c0 4.2 2.9 7.9 7 9 4.1-1.1 7-4.8 7-9V6l-7-2.5ZM9 12l2 2 4-4",
  bank: "M3.5 9.5 12 4l8.5 5.5M5 20.5h14M6.5 10.5v7M10 10.5v7M14 10.5v7M17.5 10.5v7",
  chart: "M4 20h16M7 17v-4M11 17V9M15 17v-6M19 17V6M6 9l4-4 4 3 5-5",
  briefcase: "M4 8h16v11H4zM9 8V5.5h6V8M4 13h16M11 12.5h2",
  refresh: "M19.5 8.5A8 8 0 0 0 5 7.5M4.5 15.5A8 8 0 0 0 19 16.5M19.5 4v4.5H15M4.5 20v-4.5H9",
  wallet: "M4 7.5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-10Zm0 0V6a1.5 1.5 0 0 1 1.5-1.5H16M16 13.5h.01",
  globe: "M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17ZM3.5 12h17M12 3.5c2.3 2.3 3.4 5.2 3.4 8.5s-1.1 6.2-3.4 8.5c-2.3-2.3-3.4-5.2-3.4-8.5s1.1-6.2 3.4-8.5Z",
} as const;

const programs: { title: string; text: string; icon: keyof typeof icons }[] = [
  { title: "Conventional Loans", text: "Traditional home financing", icon: "house" },
  { title: "FHA Loans", text: "Flexible qualification options", icon: "key" },
  { title: "VA Loans", text: "Eligible military borrowers", icon: "shield" },
  { title: "Jumbo Loans", text: "Higher-value properties", icon: "bank" },
  { title: "DSCR Loans", text: "Real estate investors", icon: "chart" },
  { title: "Bank Statement Loans", text: "Self-employed borrowers", icon: "briefcase" },
  { title: "Refinancing", text: "Replace your current loan", icon: "refresh" },
  { title: "Down Payment Assistance", text: "Eligible homebuyers", icon: "wallet" },
  { title: "Foreign National Loans", text: "Eligible international buyers", icon: "globe" },
];

export function LoanPrograms() {
  return (
    <section id="loan-programs" aria-labelledby="loan-programs-heading" className="scroll-mt-24 lg:scroll-mt-32 border-t border-navy/15 bg-[#eef2f7]">
      <Container className="py-12 sm:py-16">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#a35f2a]">Loan programs</p>
        <h2 id="loan-programs-heading" className="mt-2 text-3xl text-navy sm:text-4xl">
          Mortgage loan programs
        </h2>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-slate">
          Each program has its own rules. Tell me about your situation and I&apos;ll tell you which ones you may qualify for.
        </p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((p) => (
            <li key={p.title} className="flex flex-col items-center rounded-2xl border border-navy/10 bg-white px-5 py-6 text-center shadow-sm">
              <svg
                viewBox="0 0 24 24"
                className="h-7 w-7 text-[#a35f2a]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d={icons[p.icon]} />
              </svg>
              <h3 className="mt-3 text-lg font-semibold text-navy">{p.title}</h3>
              <p className="mt-1 text-slate">{p.text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-slate">All loans are subject to qualification and approval. Not every program fits every borrower or property.</p>
      </Container>
    </section>
  );
}
