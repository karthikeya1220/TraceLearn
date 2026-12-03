"use client";

import { useState } from "react";
import Link from "next/link";
import { Play, Search } from "lucide-react";
import posthog from "posthog-js";
import { formatTimestamp } from "@/lib/format";
import { lessonHref } from "@/lib/routes";
import { cn } from "@/lib/utils";

export interface TranscriptChunkItem {
  _key: string;
  startSeconds: number | null;
  text: string | null;
}

interface LessonTranscriptProps {
  chunks: TranscriptChunkItem[];
  lessonSlug: string;
  currentStartSeconds?: number;
}

export function LessonTranscript({
  chunks,
  lessonSlug,
  currentStartSeconds = 0,
}: LessonTranscriptProps) {
  const [filter, setFilter] = useState("");

  if (chunks.length === 0) {
    return (
      <div className="rounded-md border border-neutral-200 bg-surface p-6 text-center text-body text-neutral-500">
        No transcript chunks available for this video yet.
      </div>
    );
  }

  const query = filter.trim().toLowerCase();
  const visibleChunks = query
    ? chunks.filter((chunk) => chunk.text?.toLowerCase().includes(query))
    : chunks;

  return (
    <div className="flex flex-col gap-4">
      <div className="relative">
        <Search
          className="absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-neutral-500"
          strokeWidth={1.5}
          aria-hidden
        />
        <input
          type="text"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Filter spoken dialogue"
          className="h-10 w-full rounded-md border border-neutral-300 bg-surface pr-4 pl-10 text-body text-neutral-900 transition-colors duration-150 placeholder:text-neutral-500 hover:border-neutral-400 focus:border-primary-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/15"
        />
      </div>

      {visibleChunks.length === 0 ? (
        <div className="py-8 text-center text-body text-neutral-500">
          No transcript lines match &ldquo;{filter}&rdquo;.
        </div>
      ) : (
        <div className="max-h-120 divide-y divide-neutral-200 overflow-y-auto rounded-lg border border-neutral-200 bg-surface">
          {visibleChunks.map((chunk, index) => {
            const seconds = chunk.startSeconds ?? 0;
            const isActive =
              currentStartSeconds >= seconds &&
              (index === visibleChunks.length - 1 ||
                (visibleChunks[index + 1]?.startSeconds ?? Infinity) > currentStartSeconds);

            return (
              <div
                key={chunk._key ?? index}
                className={cn(
                  "group flex items-start gap-3 p-3.5 transition-colors duration-150 hover:bg-neutral-50",
                  isActive && "border-l-2 border-l-primary-500 bg-neutral-50",
                )}
              >
                <Link
                  href={lessonHref(lessonSlug, seconds)}
                  onClick={() => {
                    posthog.capture("lesson_transcript_jump", {
                      lesson_slug: lessonSlug,
                      start_seconds: seconds,
                    });
                  }}
                  className="inline-flex shrink-0 items-center gap-1 rounded-xs text-[12px] leading-4 tabular-nums text-neutral-500 transition-colors duration-150 hover:text-primary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                >
                  <Play className="size-2.5 fill-current" strokeWidth={1.5} aria-hidden />
                  {formatTimestamp(seconds)}
                </Link>

                <p className="min-w-0 flex-1 text-[14px] leading-6 text-neutral-700">{chunk.text}</p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
