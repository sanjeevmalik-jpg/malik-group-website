export function GoogleWordmark({ large = false }: { large?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-1.5 font-semibold text-navy ${large ? "text-lg" : "text-sm"}`}>
      <span className={`font-bold text-[#4285F4] ${large ? "text-2xl" : "text-base"}`} aria-hidden="true">
        G
      </span>
      Google
    </span>
  );
}

export function ZillowWordmark({ large = false }: { large?: boolean }) {
  return <span className={`font-bold text-[#006aff] ${large ? "text-lg" : "text-sm"}`}>Zillow</span>;
}
