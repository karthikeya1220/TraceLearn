"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { searchHref } from "@/lib/routes";
import { cn } from "@/lib/utils";

interface SpecimenMoment {
  id: string;
  timecode: string;
  progressPercent: number;
  title: string;
  excerpt: string;
  query: string;
}

const MOMENTS: SpecimenMoment[] = [
  {
    id: "dedupe",
    timecode: "01:42",
    progressPercent: 18,
    title: "Request memoization vs. data cache",
    excerpt: "Memoization lasts one render pass; the data cache persists across requests.",
    query: "fetch caching",
  },
  {
    id: "revalidate",
    timecode: "06:18",
    progressPercent: 52,
    title: "Revalidating tagged cache entries",
    excerpt: "Invalidate only the course or lesson tags that changed instead of the whole route.",
    query: "revalidateTag",
  },
  {
    id: "streaming",
    timecode: "11:05",
    progressPercent: 84,
    title: "Streaming slow queries with Suspense",
    excerpt: "Send the shell immediately and stream the dynamic progress panel as it resolves.",
    query: "streaming suspense",
  },
];

const RULER_TICKS = [0, 12, 24, 36, 48, 60, 72, 84, 96];

/**
 * Interactive paper-and-ink timecode index for the Hero. Lets visitors scrub between
 * chapter moments and jump straight into a real search query.
 */
export function TimecodeSpecimen() {
  const [activeIndex, setActiveIndex] = useState(1);
  const active = MOMENTS[activeIndex];

  return (
    <div
      className="animate-fade-rise rounded-lg border border-neutral-200 bg-surface p-5 shadow-xs sm:p-6"
      style={{ animationDelay: "80ms" }}
    >
      <div className="flex items-center justify-between gap-3 border-b border-neutral-200 pb-4">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex size-7 shrink-0 items-center justify-center rounded-sm bg-neutral-900 text-white">
            <Play className="size-3.5 translate-x-px fill-current" aria-hidden />
          </span>
          <div className="min-w-0">
            <p className="truncate text-[13px] leading-4 font-medium text-neutral-900">
              Data Fetching &amp; Caching
            </p>
            <p className="mt-0.5 truncate text-[12px] leading-4 text-neutral-500">
              Lesson 5.1 · Chapter index
            </p>
          </div>
        </div>

        <span
          aria-live="polite"
          className="shrink-0 rounded-xs border border-primary-200 bg-primary-50 px-2 py-0.5 font-sans text-[12px] leading-4 font-medium tabular-nums text-primary-600"
        >
          [{active.timecode}]
        </span>
      </div>

      {/* Hairline timeline ruler with vermilion playhead */}
      <div className="mt-4">
        <div className="relative h-6">
          <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-neutral-200" />
          <div
            className="absolute top-1/2 left-0 h-0.5 -translate-y-1/2 bg-primary-500 transition-[width] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{ width: `${active.progressPercent}%` }}
          />
          {RULER_TICKS.map((tick) => (
            <span
              key={tick}
              aria-hidden
              className="absolute top-1/2 h-2 w-px -translate-y-1/2 bg-neutral-300"
              style={{ left: `${tick}%` }}
            />
          ))}
          <span
            aria-hidden
            className="absolute top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-xs border border-surface bg-primary-500 transition-[left] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{ left: `${active.progressPercent}%` }}
          />
        </div>
        <p className="mt-1.5 text-[13px] leading-5 text-neutral-600">{active.excerpt}</p>
      </div>

      {/* Interactive chapter rows */}
      <div className="mt-4 flex flex-col gap-1.5" role="group" aria-label="Lesson chapter preview">
        {MOMENTS.map((moment, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={moment.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveIndex(index)}
              className={cn(
                "flex w-full items-center justify-between gap-3 rounded-md border px-3 py-2.5 text-left transition-[background-color,border-color,color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2",
                isActive
                  ? "border-primary-300 bg-primary-50/70 text-neutral-900"
                  : "border-transparent bg-transparent text-neutral-600 hover:border-neutral-200 hover:bg-neutral-50 hover:text-neutral-900",
              )}
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <span
                  className={cn(
                    "shrink-0 text-[12px] leading-4 font-medium tabular-nums",
                    isActive ? "text-primary-600" : "text-neutral-400",
                  )}
                >
                  {moment.timecode}
                </span>
                <span className="truncate text-[13px] leading-5 font-medium">{moment.title}</span>
              </span>
              <span
                aria-hidden
                className={cn(
                  "size-1.5 shrink-0 rounded-full transition-colors duration-150",
                  isActive ? "bg-primary-500" : "bg-neutral-300",
                )}
              />
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-neutral-200 pt-3.5">
        <span className="text-[12px] leading-4 text-neutral-500">Try live search</span>
        <Link
          href={searchHref(active.query)}
          className="inline-flex items-center gap-1.5 rounded-xs text-[13px] leading-5 font-medium text-primary-500 transition-colors duration-150 hover:text-primary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
        >
          Search &ldquo;{active.query}&rdquo;
          <ArrowRight className="size-3.5" strokeWidth={1.5} aria-hidden />
        </Link>
      </div>
    </div>
  );
}
