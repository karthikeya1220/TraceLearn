"use client";

import { useState } from "react";
import { CheckCircle2, Circle } from "lucide-react";
import posthog from "posthog-js";
import type { CurriculumLesson } from "@/components/lesson/lesson-curriculum";
import { LessonFooterNavLink } from "@/components/lesson/lesson-footer-nav-link";
import { useLearnerProgress } from "@/components/progress/progress-provider";
import { buttonClasses } from "@/components/ui/button";
import { formatDuration } from "@/lib/format";
import { lessonHref } from "@/lib/routes";
import { cn } from "@/lib/utils";

interface LessonFooterNavProps {
  previous: CurriculumLesson | null;
  next: CurriculumLesson | null;
  /** The lesson being navigated away from, so the move has a direction in analytics. */
  currentLessonSlug: string;
  className?: string;
}

/** Moves through the curriculum in order, with the one completion control for the page. */
export function LessonFooterNav({
  previous,
  next,
  currentLessonSlug,
  className,
}: LessonFooterNavProps) {
  const { isCompleted, toggleCompleted, isLoading } = useLearnerProgress();
  const completed = isCompleted(currentLessonSlug);
  const [pending, setPending] = useState(false);

  const toggleComplete = async () => {
    setPending(true);
    await toggleCompleted(currentLessonSlug);
    setPending(false);
    posthog.capture(completed ? "lesson_marked_incomplete" : "lesson_completed", {
      lesson_slug: currentLessonSlug,
    });
  };

  return (
    <nav
      aria-label="Lesson navigation"
      className={cn(
        "flex flex-col justify-between gap-4 border-t border-neutral-200 bg-surface px-6 py-4 sm:flex-row sm:items-center sm:gap-6 sm:px-8",
        className,
      )}
    >
      {previous?.slug ? (
        <div className="flex items-center gap-4">
          <LessonFooterNavLink
            href={lessonHref(previous.slug)}
            fromLessonSlug={currentLessonSlug}
            toLessonSlug={previous.slug}
            direction="previous"
            className={buttonClasses({
              variant: "secondary",
              className: "h-10 w-full shrink-0 px-4 sm:w-auto",
            })}
          >
            Previous lesson
          </LessonFooterNavLink>
          <span className="hidden min-w-0 lg:block">
            <span className="block truncate text-[13px] leading-5 text-neutral-900">
              {previous.title}
            </span>
            <span className="block text-[12px] leading-4 tabular-nums text-neutral-500">
              {formatDuration(previous.duration)}
            </span>
          </span>
        </div>
      ) : (
        <div className="hidden sm:block" />
      )}

      <button
        type="button"
        onClick={toggleComplete}
        disabled={isLoading || pending}
        aria-pressed={completed}
        className={cn(
          "mx-auto flex h-10 w-full items-center justify-center gap-2 rounded-md border px-4 text-[14px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed sm:w-auto",
          completed
            ? "border-success/30 bg-success/5 text-success hover:bg-success/10"
            : "border-neutral-300 bg-surface text-neutral-700 hover:border-neutral-400 hover:text-neutral-900",
        )}
      >
        {completed ? (
          <>
            <CheckCircle2 className="size-4 text-success" strokeWidth={1.5} aria-hidden />
            Completed
          </>
        ) : (
          <>
            <Circle className="size-4 text-neutral-400" strokeWidth={1.5} aria-hidden />
            Mark as complete
          </>
        )}
      </button>

      {next?.slug ? (
        <div className="flex items-center gap-4 sm:justify-end">
          <span className="hidden min-w-0 text-right lg:block">
            <span className="block truncate text-[13px] leading-5 text-neutral-900">
              {next.title}
            </span>
            <span className="block text-[12px] leading-4 tabular-nums text-neutral-500">
              {formatDuration(next.duration)}
            </span>
          </span>
          <LessonFooterNavLink
            href={lessonHref(next.slug)}
            fromLessonSlug={currentLessonSlug}
            toLessonSlug={next.slug}
            direction="next"
            className={buttonClasses({ className: "h-10 w-full shrink-0 px-4 sm:w-auto" })}
          >
            Next lesson
          </LessonFooterNavLink>
        </div>
      ) : (
        <div className="hidden sm:block" />
      )}
    </nav>
  );
}
