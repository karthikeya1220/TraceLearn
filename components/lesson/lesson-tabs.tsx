"use client";

import { type ReactNode, useId, useRef, useState } from "react";
import { NotebookPen } from "lucide-react";
import posthog from "posthog-js";
import { cn } from "@/lib/utils";
import { LessonChapters, type ChapterItem } from "@/components/lesson/lesson-chapters";
import { LessonTranscript, type TranscriptChunkItem } from "@/components/lesson/lesson-transcript";

type TabId = "content" | "chapters" | "transcript" | "notes";

interface LessonTabsProps {
  /** Server-rendered lesson body. */
  children: ReactNode;
  lessonSlug: string;
  chapters?: ChapterItem[];
  chunks?: TranscriptChunkItem[];
  startSeconds?: number;
}

/**
 * Lesson content / chapters / transcript / notes.
 */
export function LessonTabs({
  children,
  lessonSlug,
  chapters = [],
  chunks = [],
  startSeconds = 0,
}: LessonTabsProps) {
  const [active, setActive] = useState<TabId>("content");
  const baseId = useId();
  const tabRefs = useRef<Record<TabId, HTMLButtonElement | null>>({
    content: null,
    chapters: null,
    transcript: null,
    notes: null,
  });

  const tabs: { id: TabId; label: string; count?: number }[] = [
    { id: "content", label: "Lesson content" },
    ...(chapters.length > 0
      ? [{ id: "chapters" as TabId, label: "Chapters", count: chapters.length }]
      : []),
    ...(chunks.length > 0
      ? [{ id: "transcript" as TabId, label: "Transcript", count: chunks.length }]
      : []),
    { id: "notes", label: "Notes" },
  ];

  const select = (id: TabId) => {
    setActive(id);
    posthog.capture("lesson_tab_changed", { lesson_slug: lessonSlug, tab: id });
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();

    const index = tabs.findIndex((tab) => tab.id === active);
    const offset = event.key === "ArrowRight" ? 1 : -1;
    const next = tabs[(index + offset + tabs.length) % tabs.length];

    select(next.id);
    tabRefs.current[next.id]?.focus();
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="Lesson"
        onKeyDown={onKeyDown}
        className="flex gap-6 border-b border-neutral-200"
      >
        {tabs.map((tab) => {
          const isActive = tab.id === active;
          return (
            <button
              key={tab.id}
              ref={(node) => {
                tabRefs.current[tab.id] = node;
              }}
              type="button"
              role="tab"
              id={`${baseId}-${tab.id}-tab`}
              aria-selected={isActive}
              aria-controls={`${baseId}-${tab.id}-panel`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => select(tab.id)}
              className={cn(
                "-mb-px flex items-center gap-1.5 border-b transition-colors duration-150 px-0 pb-3 text-[14px] leading-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2",
                isActive
                  ? "border-primary-500 text-neutral-900"
                  : "border-transparent text-neutral-500 hover:text-neutral-900",
              )}
            >
              <span>{tab.label}</span>
              {tab.count !== undefined && (
                <span className="text-[12px] leading-4 tabular-nums text-neutral-400">
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`${baseId}-content-panel`}
        aria-labelledby={`${baseId}-content-tab`}
        hidden={active !== "content"}
        className="pt-8"
      >
        {children}
      </div>

      {chapters.length > 0 && (
        <div
          role="tabpanel"
          id={`${baseId}-chapters-panel`}
          aria-labelledby={`${baseId}-chapters-tab`}
          hidden={active !== "chapters"}
          tabIndex={0}
          className="pt-8"
        >
          <LessonChapters
            chapters={chapters}
            lessonSlug={lessonSlug}
            currentStartSeconds={startSeconds}
          />
        </div>
      )}

      {chunks.length > 0 && (
        <div
          role="tabpanel"
          id={`${baseId}-transcript-panel`}
          aria-labelledby={`${baseId}-transcript-tab`}
          hidden={active !== "transcript"}
          tabIndex={0}
          className="pt-8"
        >
          <LessonTranscript
            chunks={chunks}
            lessonSlug={lessonSlug}
            currentStartSeconds={startSeconds}
          />
        </div>
      )}

      <div
        role="tabpanel"
        id={`${baseId}-notes-panel`}
        aria-labelledby={`${baseId}-notes-tab`}
        hidden={active !== "notes"}
        tabIndex={0}
        className="pt-8"
      >
        <div className="flex flex-col items-start gap-2 rounded-lg border border-neutral-200 bg-surface px-6 py-10">
          <NotebookPen className="size-5 text-neutral-400" strokeWidth={1.5} aria-hidden />
          <p className="mt-2 text-[15px] leading-6 font-medium text-neutral-900">
            Your notes will live here
          </p>
          <p className="max-w-md text-body text-neutral-600">
            Note taking is not available yet. Nothing you type would be saved, so this tab stays
            read-only for now.
          </p>
        </div>
      </div>
    </div>
  );
}
