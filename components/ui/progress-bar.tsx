import { cn } from "@/lib/utils";

interface ProgressBarProps {
  /** Completion percentage, 0–100. */
  value: number;
  showLabel?: boolean;
  className?: string;
}

/**
 * Course progress. The fill ends in the signature timestamp tick: a 2px vermilion
 * rule standing a little proud of the track, marking exactly where the learner is.
 */
export function ProgressBar({ value, showLabel = true, className }: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, Math.round(value)));

  return (
    <div className={cn("flex items-center gap-4", className)}>
      <div className="relative w-full">
        <div
          role="progressbar"
          aria-valuenow={clamped}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Course progress"
          className="h-1.5 w-full overflow-hidden rounded-xs bg-neutral-200"
        >
          <div className="h-full bg-primary-500" style={{ width: `${clamped}%` }} />
        </div>
        {clamped > 0 && (
          <span
            aria-hidden
            className="absolute top-1/2 h-3 w-0.5 -translate-x-1/2 -translate-y-1/2 bg-primary-500"
            style={{ left: `${clamped}%` }}
          />
        )}
      </div>
      {showLabel && (
        <span className="shrink-0 text-body tabular-nums text-neutral-500">
          <span className="font-medium text-neutral-900">{clamped}%</span> complete
        </span>
      )}
    </div>
  );
}
