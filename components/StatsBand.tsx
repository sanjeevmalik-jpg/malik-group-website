const stats = [
  {
    value: "$100M+",
    label: "Team Sales",
    icon: "M9 14.5a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11ZM14.6 9.6a5.5 5.5 0 1 1-5 5M8.3 7l1.2-.8v4.6",
  },
  {
    value: "225+",
    label: "Families Served by Team",
    icon: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8",
  },
  { value: "15+", label: "Years of Real Estate Experience", icon: "M4 5h16v15H4zM4 9.5h16M8.5 3v4M15.5 3v4" },
  { value: "5×", label: "Consecutive ICON Agent", icon: "M12 14a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM9 13.2 8 21l4-2.2 4 2.2-1-7.8" },
];

/** Navy band of four centered stats: gold icon, gold number, white label. Used on the homepage and the About page. */
export function StatsBand({ className = "" }: { className?: string }) {
  return (
    <ul className={`grid grid-cols-2 gap-y-8 rounded-2xl bg-navy px-4 py-8 text-center text-white lg:grid-cols-4 lg:py-7 ${className}`}>
      {stats.map((stat) => (
        <li key={stat.label} className="flex flex-col items-center px-2">
          <svg viewBox="0 0 24 24" className="h-7 w-7 text-[#d9a66c]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d={stat.icon} />
          </svg>
          <p className="mt-3 text-3xl font-bold leading-none text-[#d9a66c]">{stat.value}</p>
          <p className="mt-2 text-sm leading-snug text-white">{stat.label}</p>
        </li>
      ))}
    </ul>
  );
}
