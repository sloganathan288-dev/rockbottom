/**
 * Route-level loading UI — shown while a page chunk loads.
 */
export default function Loading() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center bg-cloud">
      <div className="flex flex-col items-center gap-4">
        <span className="flex h-14 w-14 animate-bounce items-center justify-center rounded-2xl bg-brand font-display text-lg font-bold text-charcoal">
          RB
        </span>
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-charcoal/50">
          Loading
        </span>
      </div>
    </div>
  );
}
