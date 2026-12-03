"use client";

import { Bookmark } from "lucide-react";
import posthog from "posthog-js";

/**
 * Presentational, like the header's notification bell (AGENTS.md §7): there is no bookmark store,
 * so the button only reports intent to analytics.
 */
export function LessonBookmarkButton({ lessonSlug }: { lessonSlug: string }) {
  return (
    <button
      type="button"
      aria-label="Bookmark this lesson"
      onClick={() => posthog.capture("lesson_bookmarked", { lesson_slug: lessonSlug })}
      className="flex size-10 shrink-0 items-center justify-center rounded-md border border-neutral-300 bg-surface text-neutral-600 transition-colors duration-150 hover:border-neutral-400 hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
    >
      <Bookmark className="size-4" strokeWidth={1.5} aria-hidden />
    </button>
  );
}
