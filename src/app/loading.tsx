export default function Loading() {
  return (
    <div className="min-h-[60vh] bg-[#F9F8F5]">
      <div className="fixed left-0 right-0 top-0 z-50 h-0.5 overflow-hidden bg-[#F1EFEA]">
        <div className="animate-top-progress h-full w-full bg-[#B88928]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="h-4 w-40 animate-pulse rounded bg-[#DDDAD2]" />
        <div className="mt-4 h-10 w-3/4 max-w-xl animate-pulse rounded bg-[#DDDAD2]" />
        <div className="mt-3 h-5 w-2/3 max-w-lg animate-pulse rounded bg-[#DDDAD2]/70" />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-72 animate-pulse rounded-md border border-[#DDDAD2] bg-white p-6"
            >
              <div className="h-36 rounded bg-[#F1EFEA]" />
              <div className="mt-4 h-5 w-3/4 rounded bg-[#DDDAD2]" />
              <div className="mt-2 h-4 w-1/2 rounded bg-[#F1EFEA]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
