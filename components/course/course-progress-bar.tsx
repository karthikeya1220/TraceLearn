"use client";

import { CourseResumeLink } from "@/components/course/course-resume-link";
import { useLearnerProgress } from "@/components/progress/progress-provider";
import { cn } from "@/lib/utils";

interface CourseProgressBarProps {
  /** 0–100 initial/fallback value. */
  percentComplete?: number;
  /** Where "Continue learning" goes — the resume position once progress exists. */
  continueHref: string | null;
  /** Carried onto the resume event. */
  courseSlug: string;
  /** Array of all lesson slugs belonging to this course to calculate live percentage. */
  lessonSlugs?: string[];
  className?: string;
}

/**
 * The bar pinned to the bottom of the course page. Dynamically computes completion
 * from the learner's progress.
 */
export function CourseProgressBar({
  percentComplete = 0,
  continueHref,
  courseSlug,
  lessonSlugs = [],
  className,
}: CourseProgressBarProps) {
  const { isCompleted } = useLearnerProgress();

  let livePercent = percentComplete;
  if (lessonSlugs.length > 0) {
    const completedCount = lessonSlugs.filter((s) => isCompleted(s)).length;
    livePercent = Math.round((completedCount / lessonSlugs.length) * 100);
  }

  const value = Math.min(100, Math.max(0, livePercent));

  return (
    <div
      className={cn(
        "sticky bottom-4 z-10 flex flex-col gap-4 rounded-lg border border-neutral-200 bg-surface p-4 shadow-xs sm:flex-row sm:items-center sm:gap-6 sm:px-5",
        className,
      )}
    >
      <div className="shrink-0">
        <p className="text-small text-neutral-500">Your progress</p>
        <p className="mt-0.5 text-body tabular-nums text-neutral-600">
          <span className="font-medium text-neutral-900">{value}%</span>{" "}
          {value === 0 ? "not started" : value === 100 ? "completed" : "complete"}
        </p>
      </div>

      <div className="relative w-full sm:mr-auto sm:max-w-80">
        <div
          role="progressbar"
          aria-valuenow={value}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Course progress"
          className="h-1.5 w-full overflow-hidden rounded-xs bg-neutral-200"
        >
          <div className="h-full bg-primary-500" style={{ width: `${value}%` }} />
        </div>
        {value > 0 && (
          <span
            aria-hidden
            className="absolute top-1/2 h-3 w-0.5 -translate-x-1/2 -translate-y-1/2 bg-primary-500"
            style={{ left: `${value}%` }}
          />
        )}
      </div>

      {continueHref && (
        <CourseResumeLink
          href={continueHref}
          courseSlug={courseSlug}
          location="progress_bar"
          percentComplete={value}
          className="h-10 shrink-0 px-4 text-[14px]"
        />
      )}
    </div>
  );
}
