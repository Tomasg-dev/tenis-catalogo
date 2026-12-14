import { SITE_NAME } from "@/lib/config";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-baseline font-extrabold tracking-[-0.03em] ${className}`}>
      {SITE_NAME.toLowerCase()}
      <span
        aria-hidden="true"
        className="ml-0.5 inline-block h-2.5 w-2.5 rounded-full bg-[var(--color-accent)]"
      />
    </span>
  );
}
