import { StatsBand } from "@/components/StatsBand";

export function CredibilityStrip() {
  return (
    <section className="border-b border-line bg-white py-14 sm:py-16" aria-label="Experience you can trust">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <h2 className="text-center text-3xl text-navy sm:text-4xl">Experience You Can Trust. Results That Speak.</h2>
        <StatsBand className="mt-10" />
      </div>
    </section>
  );
}
