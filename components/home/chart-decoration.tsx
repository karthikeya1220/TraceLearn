import { cn } from "@/lib/utils";

/** Relative bar heights, in the two clusters either side of a gap. */
const clusters = [
  [58, 76, 92, 70, 50],
  [62, 78, 96, 66, 84],
];

interface ChartDecorationProps {
  className?: string;
}

/**
 * Flat ink bars cropped by the bottom of the page — the reference's chart foot.
 * Hard edges, no blur, no gradient. Exactly one bar is vermilion. Purely decorative.
 */
export function ChartDecoration({ className }: ChartDecorationProps) {
  return (
    <div aria-hidden className={cn("relative h-32 overflow-hidden sm:h-40", className)}>
      <div className="absolute inset-x-0 bottom-0 flex h-full items-end px-6 sm:px-8">
        {clusters.map((bars, cluster) => (
          <div
            key={cluster}
            className={cn("flex h-full flex-1 items-end gap-2", cluster === 1 && "ml-[18%]")}
          >
            {bars.map((height, index) => {
              const isAccent = cluster === 0 && index === 2;
              return (
                <div
                  key={index}
                  style={{ height: `${height}%` }}
                  className={cn(
                    "relative flex-1 transition-colors duration-200",
                    isAccent
                      ? "bg-accent"
                      : "bg-neutral-300/60 hover:bg-neutral-400/70",
                  )}
                >
                  <span
                    className={cn(
                      "block h-0.5 w-full transition-colors duration-200",
                      isAccent ? "bg-primary-700" : "bg-transparent hover:bg-primary-500",
                    )}
                  />
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
