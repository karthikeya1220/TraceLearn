"use client";

import Link from "next/link";
import { Play } from "lucide-react";
import posthog from "posthog-js";
import { formatTimestamp } from "@/lib/format";
import { lessonHref } from "@/lib/routes";
import { cn } from "@/lib/utils";

export interface ChapterItem {
  _key: string;
  startSeconds: number | null;
  label: string | null;
}

interface LessonChaptersProps {
  chapters: ChapterItem[];
  lessonSlug: string;
  currentStartSeconds?: number;
}

export function LessonChapters({
  chapters,
  lessonSlug,
  currentStartSeconds = 0,
}: LessonChaptersProps) {
  if (chapters.length === 0) {
    return (
      <div className="rounded-md border border-neutral-200 bg-surface p-6 text-center text-body text-neutral-500">
        No chapter markers available for this lesson video.
      </div>
    );
  }

  return (
    <ul className="divide-y divide-neutral-200 overflow-hidden rounded-lg border border-neutral-200 bg-surface">
      {chapters.map((chapter, index) => {
        const seconds = chapter.startSeconds ?? 0;
        const isActive =
          currentStartSeconds >= seconds &&
          (index === chapters.length - 1 ||
            (chapters[index + 1]?.startSeconds ?? Infinity) > currentStartSeconds);

        return (
          <li key={chapter._key ?? index}>
            <Link
              href={lessonHref(lessonSlug, seconds)}
              onClick={() => {
                posthog.capture("lesson_chapter_clicked", {
                  lesson_slug: lessonSlug,
                  chapter_label: chapter.label,
                  start_seconds: seconds,
                });
              }}
              className={cn(
                "flex items-center justify-between gap-4 px-4 py-3 transition-colors duration-150 hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-inset",
                isActive && "border-l-2 border-l-primary-500 bg-neutral-50",
              )}
            >
              <span className="flex min-w-0 items-center gap-3">
                <Play
                  className={cn(
                    "size-3.5 shrink-0",
                    isActive ? "fill-current text-primary-500" : "text-neutral-400",
                  )}
                  strokeWidth={1.5}
                  aria-hidden
                />
                <span className="truncate text-[14px] leading-5 text-neutral-900">
                  {chapter.label ?? `Chapter ${index + 1}`}
                </span>
              </span>

              <span className="shrink-0 text-[12px] leading-4 tabular-nums text-neutral-500">
                {formatTimestamp(seconds)}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
