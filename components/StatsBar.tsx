const GOLD = "#e0a85c";

const stats = [
  {
    value: "$100M+",
    label: "Team Sales",
    icon: "M5 7c0-1.7 3.1-3 7-3s7 1.3 7 3-3.1 3-7 3-7-1.3-7-3ZM5 7v5c0 1.7 3.1 3 7 3s7-1.3 7-3V7M5 12v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5",
  },
  {
    value: "225+",
    label: "Families Served by Team",
    icon: "M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM2.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5M10.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5",
  },
  {
    value: "15+",
    label: "Years Real Estate Experience",
    icon: "M4 5h16v15H4zM4 9.5h16M8.5 3v4M15.5 3v4M8 13h2M14 13h2M8 16.5h2M14 16.5h2",
  },
];

/** Navy band with the ICON Agent award and three headline numbers. */
export function StatsBar({ className = "" }: { className?: string }) {
  return (
    <ul
      className={`grid grid-cols-1 gap-y-5 rounded-2xl bg-navy px-6 py-6 text-white sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr] lg:gap-y-0 lg:px-2 lg:py-5 ${className}`}
    >
      <li className="flex items-center gap-4 lg:justify-center lg:px-5">
        <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2" style={{ borderColor: GOLD, color: GOLD }} aria-hidden="true">
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor">
            <path d="m12 3.5 2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8L12 3.5Z" />
          </svg>
        </span>
        <p className="text-lg font-bold leading-snug">
          Five-Time Consecutive
          <br />
          eXp Realty ICON Agent
        </p>
      </li>
      {stats.map((stat) => (
        <li key={stat.label} className="flex items-center gap-4 lg:justify-center lg:border-l lg:border-white/20 lg:px-5">
          <svg
            viewBox="0 0 24 24"
            className="h-10 w-10 shrink-0"
            fill="none"
            stroke={GOLD}
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d={stat.icon} />
          </svg>
          <p>
            <span className="block text-3xl font-bold leading-none">{stat.value}</span>
            <span className="mt-1 block max-w-[10rem] text-sm leading-snug text-white/85">{stat.label}</span>
          </p>
        </li>
      ))}
    </ul>
  );
}
