export default function Loading() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
      <div className="h-16 w-2/3 animate-pulse rounded-3xl bg-[var(--color-lilac)]" />
      <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="aspect-[3/4] animate-pulse rounded-[28px] bg-[var(--color-lilac)]" />
        ))}
      </div>
    </div>
  );
}
