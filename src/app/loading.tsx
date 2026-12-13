export default function Loading() {
  return (
    <div className="min-h-[60vh] w-full bg-cream overflow-x-hidden">
      {/* Subtle Top Route Progress Bar */}
      <div className="fixed inset-x-0 top-0 z-50 h-1 overflow-hidden bg-borderSoft/50">
        <div className="h-full w-full bg-coral animate-top-progress" />
      </div>

      {/* Lightweight Content Skeleton */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="animate-pulse space-y-6">
          <div className="h-4 w-32 rounded-full bg-borderSoft" />
          <div className="h-10 w-2/3 max-w-xl rounded-xl bg-borderSoft/80" />
          <div className="h-4 w-1/2 max-w-md rounded-lg bg-borderSoft/60" />
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-64 rounded-2xl border border-borderSoft bg-white/80 p-6"
              >
                <div className="h-32 rounded-xl bg-borderSoft/50" />
                <div className="mt-4 h-4 w-3/4 rounded bg-borderSoft/70" />
                <div className="mt-2 h-3 w-1/2 rounded bg-borderSoft/50" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
