import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type BadgeVariant = "video" | "lesson" | "popular";

const variants: Record<BadgeVariant, string> = {
  video: "border border-neutral-300 bg-surface text-neutral-700",
  lesson: "border border-primary-200 bg-primary-100 text-primary-600",
  popular: "border border-primary-200 bg-primary-50 text-primary-600",
};

interface BadgeProps {
  variant?: BadgeVariant;
  children: ReactNode;
  className?: string;
}

/** A quiet label, not a pill: small text in a hairline box. */
export function Badge({ variant = "video", children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center rounded-xs px-2 py-0.5 text-[11px] leading-4 font-medium",
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
