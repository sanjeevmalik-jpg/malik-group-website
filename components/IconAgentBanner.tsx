export function CommitmentBanner({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <span className="hidden h-px flex-1 bg-line sm:block" aria-hidden="true" />
      <p className="text-center font-display text-xl font-semibold italic text-navy sm:text-3xl">
        Your{" "}Goals. Your{" "}Investment. My{" "}Commitment.
      </p>
      <span className="hidden h-px flex-1 bg-line sm:block" aria-hidden="true" />
    </div>
  );
}
