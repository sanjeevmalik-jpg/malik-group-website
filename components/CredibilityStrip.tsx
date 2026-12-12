const stats = [
  { value: "$100M+", label: "Real Estate Sales" },
  { value: "225+", label: "Families Served" },
  { value: "15+", label: "Years of Experience" },
  { value: "160+", label: "Google Reviews" },
  { value: "4.9/5", label: "Zillow · 150 Reviews" },
  { value: "5×", label: "Consecutive eXp ICON Agent" },
];

export function CredibilityStrip() {
  return (
    <section className="border-b border-line bg-white py-14 sm:py-16" aria-label="Experience you can trust">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <h2 className="text-center text-3xl text-navy sm:text-4xl">Experience You Can Trust. Results That Speak.</h2>
        <ul className="mt-12 grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-3 lg:gap-y-14">
          {stats.map((stat) => (
            <li key={stat.label} className="flex flex-col items-center text-center">
              <p className="font-display text-4xl font-bold leading-none text-navy sm:text-5xl">{stat.value}</p>
              <span className="mt-3 h-[3px] w-8 rounded-full bg-orange" aria-hidden="true" />
              <p className="mt-3 max-w-[14rem] text-sm text-slate sm:text-base">{stat.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
