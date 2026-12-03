"use client";

import { useId, useState } from "react";
import { ChevronDown, PlayCircle } from "lucide-react";
import Link from "next/link";
import posthog from "posthog-js";
import type { COURSE_BY_SLUG_QUERY_RESULT } from "@/sanity.types";
import { Button } from "@/components/ui/button";
import { formatDuration, lessonLabel, pluralize } from "@/lib/format";
import { lessonHref } from "@/lib/routes";
import { cn } from "@/lib/utils";

type Course = NonNullable<COURSE_BY_SLUG_QUERY_RESULT>;
type Module = NonNullable<Course["modules"]>[number];

/** How many modules are listed before the "Show all" toggle takes over. */
const COLLAPSED_MODULE_COUNT = 6;

interface CourseContentProps {
  modules: Module[];
  /** Total course runtime in seconds, summed by GROQ. */
  durationSeconds: number | null;
}

/**
 * The curriculum accordion. Module and lesson numbers come from array order (AGENTS.md §7), so
 * nothing here reads a stored number.
 */
export function CourseContent({ modules, durationSeconds }: CourseContentProps) {
  const [openKeys, setOpenKeys] = useState<string[]>([]);
  const [showAll, setShowAll] = useState(false);
  const panelId = useId();

  const isTruncated = modules.length > COLLAPSED_MODULE_COUNT;
  const visible = isTruncated && !showAll ? modules.slice(0, COLLAPSED_MODULE_COUNT) : modules;
  const duration = formatDuration(durationSeconds);

  const toggle = (key: string, moduleTitle: string | null, moduleIndex: number) => {
    const isCurrentlyOpen = openKeys.includes(key);
    setOpenKeys((keys) =>
      isCurrentlyOpen ? keys.filter((open) => open !== key) : [...keys, key],
    );
    posthog.capture(isCurrentlyOpen ? "module_collapsed" : "module_expanded", {
      module_index: moduleIndex + 1,
      module_title: moduleTitle,
    });
  };

  return (
    <section aria-labelledby="course-content">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h2 id="course-content" className="text-heading-1 text-neutral-900">
          Course content
        </h2>
        <p className="text-[13px] leading-5 tabular-nums text-neutral-500">
          {pluralize(modules.length, "module")}
          {duration && <span aria-hidden> · </span>}
          {duration}
        </p>
      </div>

      <ul className="mt-6 overflow-hidden rounded-lg border border-neutral-200 bg-surface">
        {visible.map((module, moduleIndex) => {
          const key = module._key;
          const isOpen = openKeys.includes(key);
          const lessons = module.lessons ?? [];
          const moduleDuration = formatDuration(module.durationSeconds);
          const contentId = `${panelId}-${key}`;

          return (
            <li key={key} className="border-b border-neutral-200 last:border-b-0">
              <button
                type="button"
                onClick={() => toggle(key, module.title ?? null, moduleIndex)}
                aria-expanded={isOpen}
                aria-controls={contentId}
                className="flex w-full items-center gap-4 px-5 py-4 text-left transition-colors duration-150 hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-inset"
              >
                <span className="flex size-7 shrink-0 items-center justify-center rounded-sm border border-neutral-200 text-[12px] leading-none font-medium tabular-nums text-neutral-600">
                  {moduleIndex + 1}
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block text-[15px] leading-6 font-medium text-neutral-900">
                    {module.title}
                  </span>
                  {module.summary && (
                    <span className="mt-0.5 block text-[13px] leading-5 text-neutral-500">
                      {module.summary}
                    </span>
                  )}
                </span>

                {moduleDuration && (
                  <span className="shrink-0 text-[13px] leading-5 whitespace-nowrap tabular-nums text-neutral-500">
                    {moduleDuration}
                  </span>
                )}

                <ChevronDown
                  className={cn(
                    "size-4 shrink-0 text-neutral-400 transition-transform duration-150",
                    isOpen && "rotate-180",
                  )}
                  strokeWidth={1.5}
                  aria-hidden
                />
              </button>

              {isOpen && (
                <ul id={contentId} className="border-t border-neutral-200 pb-3 pl-16">
                  {lessons.map((lesson, lessonIndex) => (
                    <li key={lesson._id}>
                      {lesson.slug ? (
                        <Link
                          href={lessonHref(lesson.slug)}
                          className="flex items-center gap-4 py-2.5 pr-5 transition-colors duration-150 hover:text-primary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-inset"
                          onClick={() =>
                            posthog.capture("lesson_clicked", {
                              lesson_label: lessonLabel(moduleIndex, lessonIndex),
                              module_index: moduleIndex + 1,
                            })
                          }
                        >
                          <LessonRow
                            label={lessonLabel(moduleIndex, lessonIndex)}
                            title={lesson.title}
                            duration={lesson.duration}
                            freePreview={lesson.freePreview}
                          />
                        </Link>
                      ) : (
                        <div className="flex items-center gap-4 py-2.5 pr-5">
                          <LessonRow
                            label={lessonLabel(moduleIndex, lessonIndex)}
                            title={lesson.title}
                            duration={lesson.duration}
                            freePreview={lesson.freePreview}
                          />
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>

      {isTruncated && (
        <div className="mt-6 flex justify-center">
          <Button
            type="button"
            variant="secondary"
            onClick={() => {
              const next = !showAll;
              setShowAll(next);
              posthog.capture("course_content_show_all_toggled", {
                expanded: next,
                total_modules: modules.length,
              });
            }}
            aria-expanded={showAll}
          >
            {showAll ? "Show fewer modules" : `Show all ${modules.length} modules`}
            <ChevronDown
              className={cn("size-4 transition-transform duration-150", showAll && "rotate-180")}
              strokeWidth={1.5}
              aria-hidden
            />
          </Button>
        </div>
      )}
    </section>
  );
}

interface LessonRowProps {
  label: string;
  title: string | null;
  duration: number | null;
  freePreview: boolean | null;
}

function LessonRow({ label, title, duration, freePreview }: LessonRowProps) {
  const formatted = formatDuration(duration);

  return (
    <>
      <PlayCircle className="size-4 shrink-0 text-neutral-300" strokeWidth={1.5} aria-hidden />
      <span className="w-9 shrink-0 text-[12px] leading-5 tabular-nums text-neutral-500">
        {label}
      </span>
      <span className="min-w-0 flex-1 text-body text-neutral-700">{title}</span>
      {freePreview && (
        <span className="shrink-0 text-[12px] leading-4 whitespace-nowrap text-primary-500">
          Free preview
        </span>
      )}
      {formatted && (
        <span className="shrink-0 text-[13px] leading-5 whitespace-nowrap tabular-nums text-neutral-500">
          {formatted}
        </span>
      )}
    </>
  );
}
