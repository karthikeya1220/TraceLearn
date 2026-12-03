import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  /** Size of the mark in px. The wordmark scales with it. */
  size?: number;
  showWordmark?: boolean;
}

export function LogoMark({ size = 28, className }: Omit<LogoProps, "showWordmark">) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      role="img"
      aria-label="TraceLearn"
      className={cn("shrink-0", className)}
    >
      {/* Outer downward triangle, in the marking-pencil vermilion. */}
      <path d="M2.5 4.5h23L14 25.5 2.5 4.5Z" fill="#BF4526" />
      {/* Notched inner V, cut out of the triangle. */}
      <path d="M9.2 4.5h9.6L14 13.2 9.2 4.5Z" fill="#FBF8F6" />
      <path d="M11.1 10.3h5.8L14 15.6l-2.9-5.3Z" fill="#E65E3B" />
    </svg>
  );
}

export function Logo({ size = 28, showWordmark = true, className }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark size={size} />
      {showWordmark && (
        <span
          className="font-sans font-semibold tracking-[-0.01em] text-neutral-900"
          style={{
            fontSize: size * 0.64,
            lineHeight: 1,
          }}
        >
          TraceLearn
        </span>
      )}
    </span>
  );
}
