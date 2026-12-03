"use client";

import { useId, useState } from "react";
import { ArrowLeft, Check, ChevronDown, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import posthog from "posthog-js";
import { useLearnerProgress } from "@/components/progress/progress-provider";
import type { CurriculumModule } from "@/components/lesson/lesson-curriculum";
import { formatDuration } from "@/lib/format";
import { courseHref, lessonHref } from "@/lib/routes";
import { cn } from "@/lib/utils";

interface LessonSidebarProps {
  courseTitle: string | null;
  courseSlug: string | null;
  /** Pre-sized course tile URL, or null when the course has no cover image. */
  courseImageUrl: string | null;
  courseImageAlt: string;
  modules: CurriculumModule[];
  /**
   * 0–100 fallback. Live completion comes from the progress context when available.
   */
  percentComplete: number;
  /** Modules the learner has finished, shown with a check instead of a chevron. */
  completedModuleKeys?: string[];
  className?: string;
}

/**
 * The curriculum rail beside the video. The module holding the current lesson starts expanded and
 * its rows carry the "Now playing" treatment, which is derived from the URL, not from progress.
 */
export function LessonSidebar({
  courseTitle,
  courseSlug,
  courseImageUrl,
  courseImageAlt,
  modules,
  percentComplete,
  completedModuleKeys = [],
  className,
}: LessonSidebarProps) {
  const { isCompleted } = useLearnerProgress();
  const currentModuleKey = modules.find((module) => module.containsCurrentLesson)?._key;
  const [openKeys, setOpenKeys] = useState<string[]>(currentModuleKey ? [currentModuleKey] : []);
  const panelId = useId();

  const allLessons = modules.flatMap((module) => module.lessons);
  const totalLessonsCount = allLessons.length;
  const completedLessonsCount = allLessons.filter((l) => l.slug && isCompleted(l.slug)).length;
  const computedPercent =
    totalLessonsCount > 0 ? (completedLessonsCount / totalLessonsCount) * 100 : percentComplete;
  const value = Math.min(100, Math.max(0, Math.round(computedPercent)));

  const toggle = (module: CurriculumModule) => {
    const isOpen = openKeys.includes(module._key);
    setOpenKeys((keys) =>
      isOpen ? keys.filter((key) => key !== module._key) : [...keys, module._key],
    );
    posthog.capture(isOpen ? "module_collapsed" : "module_expanded", {
      module_index: module.index + 1,
      module_title: module.title,
      surface: "lesson_sidebar",
    });
  };

  const currentModuleNumber = modules.find((module) => module.containsCurrentLesson)?.index;
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <div className={cn("flex flex-col", className)}>
      {/* Below lg the rail collapses to a disclosure so the video leads the page (AGENTS.md §3). */}
      <button
        type="button"
        onClick={() => setIsMobileOpen((open) => !open)}
        aria-expanded={isMobileOpen}
        aria-controls={`${panelId}-rail`}
        className="flex items-center justify-between gap-3 border-b border-neutral-200 px-6 py-4 text-[14px] leading-5 font-medium text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-inset lg:hidden"
      >
        Course content
        <ChevronDown
          className={cn(
            "size-4 text-neutral-500 transition-transform duration-150",
            isMobileOpen && "rotate-180",
          )}
          strokeWidth={1.5}
          aria-hidden
        />
      </button>

      <div
        id={`${panelId}-rail`}
        className={cn("flex-col", isMobileOpen ? "flex" : "hidden lg:flex")}
      >
        {courseSlug && (
          <Link
            href={courseHref(courseSlug)}
            className="mx-6 mt-6 inline-flex w-fit items-center gap-2 rounded-xs text-[13px] leading-5 text-neutral-600 transition-colors duration-150 hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
          >
            <ArrowLeft className="size-3.5" strokeWidth={1.5} aria-hidden />
            Back to course
          </Link>
        )}

        <div className="mt-5 flex items-center gap-3 border-b border-neutral-200 px-6 py-5">
          {courseImageUrl && (
            <Image
              src={courseImageUrl}
              alt={courseImageAlt}
              width={44}
              height={44}
              className="size-11 shrink-0 rounded-sm border border-neutral-200 object-cover"
            />
          )}
          <div className="min-w-0 flex-1">
            <p className="line-clamp-2 text-[14px] leading-5 font-medium text-neutral-900">
              {courseTitle}
            </p>
            <p className="mt-1 text-[12px] leading-4 tabular-nums text-neutral-500">
              {value}% complete
            </p>
            <div
              role="progressbar"
              aria-valuenow={value}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Course progress"
              className="relative mt-1.5 h-1 w-full overflow-hidden rounded-xs bg-neutral-200"
            >
              <div className="h-full bg-primary-500" style={{ width: `${value}%` }} />
            </div>
          </div>
        </div>

        {modules.length > 0 && (
          <>
            <p className="flex items-center justify-between gap-3 border-b border-neutral-200 px-6 py-4 text-[13px] leading-5 tabular-nums text-neutral-600">
              Module {(currentModuleNumber ?? 0) + 1} of {modules.length}
            </p>

            <ul>
              {modules.map((module) => {
                const isOpen = openKeys.includes(module._key);
                const isCurrent = module.containsCurrentLesson;
                const duration = formatDuration(module.durationSeconds);
                const contentId = `${panelId}-${module._key}`;
                const isModuleFinished =
                  module.lessons.length > 0 &&
                  module.lessons.every((l) => l.slug && isCompleted(l.slug));

                return (
                  <li
                    key={module._key}
                    className={cn(
                      "border-b border-neutral-200",
                      isCurrent && "border-l-2 border-l-primary-500 bg-neutral-50",
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => toggle(module)}
                      aria-expanded={isOpen}
                      aria-controls={contentId}
                      className="flex w-full items-start gap-3 px-6 py-3.5 text-left transition-colors duration-150 hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-inset"
                    >
                      <span
                        className={cn(
                          "mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-xs border text-[11px] leading-none font-medium tabular-nums",
                          isCurrent
                            ? "border-primary-500 bg-primary-500 text-white"
                            : "border-neutral-200 text-neutral-600",
                        )}
                        aria-hidden
                      >
                        {module.index + 1}
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="block text-[13px] leading-5 font-medium text-neutral-900">
                          {module.title}
                        </span>
                        {duration && (
                          <span className="mt-0.5 block text-[12px] leading-4 tabular-nums text-neutral-500">
                            {duration}
                          </span>
                        )}
                      </span>

                      {(isModuleFinished || completedModuleKeys.includes(module._key)) &&
                      !isCurrent ? (
                        <CompletedMark className="mt-0.5 shrink-0" />
                      ) : (
                        <ChevronDown
                          className={cn(
                            "mt-0.5 size-4 shrink-0 text-neutral-400 transition-transform duration-150",
                            isOpen && "rotate-180",
                          )}
                          strokeWidth={1.5}
                          aria-hidden
                        />
                      )}
                    </button>

                    {isOpen && (
                      <ul id={contentId} className="pb-2">
                        {module.lessons.map((lesson) => {
                          const lessonDuration = formatDuration(lesson.duration);
                          const isLessonFinished = lesson.slug ? isCompleted(lesson.slug) : false;

                          const row = (
                            <>
                              <span className="relative flex w-6 shrink-0 justify-center" aria-hidden>
                                {isLessonFinished ? (
                                  <CompletedMark className="mt-0.5" />
                                ) : (
                                  <span
                                    className={cn(
                                      "mt-1.5 size-1.5 rounded-full",
                                      lesson.isCurrent ? "bg-primary-500" : "bg-neutral-300",
                                    )}
                                  />
                                )}
                              </span>
                              <span className="min-w-0 flex-1">
                                <span
                                  className={cn(
                                    "block text-[13px] leading-5",
                                    lesson.isCurrent
                                      ? "font-medium text-primary-600"
                                      : isLessonFinished
                                        ? "text-neutral-400 line-through"
                                        : "text-neutral-600",
                                  )}
                                >
                                  {lesson.title}
                                </span>
                                <span
                                  className={cn(
                                    "mt-0.5 block text-[12px] leading-4 tabular-nums",
                                    lesson.isCurrent
                                      ? "text-primary-500"
                                      : "text-neutral-500",
                                  )}
                                >
                                  {lesson.isCurrent ? "Now playing" : lessonDuration}
                                </span>
                              </span>
                              {lesson.isCurrent && (
                                <Play
                                  className="mt-1 size-3 shrink-0 fill-current text-primary-500"
                                  strokeWidth={1.5}
                                  aria-hidden
                                />
                              )}
                            </>
                          );

                          return (
                            <li key={lesson._id}>
                              {lesson.slug && !lesson.isCurrent ? (
                                <Link
                                  href={lessonHref(lesson.slug)}
                                  className="flex items-start gap-3 py-2 pr-6 pl-6 transition-colors duration-150 hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-inset"
                                  onClick={() =>
                                    posthog.capture("lesson_clicked", {
                                      lesson_label: lesson.label,
                                      module_index: module.index + 1,
                                      surface: "lesson_sidebar",
                                    })
                                  }
                                >
                                  {row}
                                </Link>
                              ) : (
                                <div
                                  aria-current={lesson.isCurrent ? "page" : undefined}
                                  className="flex items-start gap-3 py-2 pr-6 pl-6"
                                >
                                  {row}
                                </div>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}

/** Rendered only once progress exists; kept here so the sidebar's completed state has one home. */
export function CompletedMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "flex size-4 items-center justify-center rounded-xs border border-success text-success",
        className,
      )}
      aria-label="Completed"
    >
      <Check className="size-2.5" strokeWidth={2} aria-hidden />
    </span>
  );
}
