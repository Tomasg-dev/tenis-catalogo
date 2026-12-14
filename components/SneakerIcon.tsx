export default function SneakerIcon({
  className = "",
  strokeWidth = 2.5,
}: {
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 120 60"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M6 44 C6 36 10 30 16 28 L40 22 L52 10 L64 14 L62 24 C74 30 92 32 108 36 C114 38 116 42 116 46 L116 50 L6 50 Z" />
      <path d="M6 44 L116 44" />
      <path d="M44 24 L50 30 M52 20 L58 26" />
    </svg>
  );
}
