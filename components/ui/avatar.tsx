import { cn } from "@/lib/utils";

interface AvatarProps {
  /** Full name of the person; initials are derived from it. */
  name: string;
  /** Diameter in px. */
  size?: number;
  className?: string;
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

/** Initials avatar, until a real image source exists. */
export function Avatar({ name, size = 48, className }: AvatarProps) {
  return (
    <span
      role="img"
      aria-label={name}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-neutral-100 font-sans font-medium text-neutral-700",
        className,
      )}
      style={{ width: size, height: size, fontSize: size * 0.32, lineHeight: 1 }}
    >
      {initials(name)}
    </span>
  );
}
