import Image from "next/image";
import { ChevronRight, CirclePlay, FileText, FolderClosed, Play } from "lucide-react";
import { ResultCard } from "@/components/search/result-card";
import { formatTimestamp } from "@/lib/format";
import type { SearchResultContext } from "@/lib/analytics/search-result-context";
import type { VideoSearchResult } from "@/lib/search/types";
import { urlFor } from "@/sanity/lib/image";

/**
 * A lesson's video matched at a specific moment (AGENTS.md §11). The action watches from that
 * second on the lesson page — the link already carries it, built server-side by `lessonHref`.
 */
export function VideoResultCard({
  result,
  context,
}: {
  result: VideoSearchResult;
  context: SearchResultContext;
}) {
  const startLabel = formatTimestamp(result.startSeconds);
  const duration = result.durationSeconds ? formatTimestamp(result.durationSeconds) : null;

  return (
    <ResultCard
      href={result.href}
      result={result}
      context={context}
      courseTitle={result.courseTitle}
      courseIconRef={result.courseIconRef}
      badge={{ variant: "video", label: "Video" }}
      title={result.lessonTitle}
      description={result.reason}
      media={
        <div className="relative aspect-video w-full overflow-hidden rounded-md border border-neutral-200 bg-neutral-900">
          {result.thumbnailRef && (
            <Image
              src={urlFor(result.thumbnailRef).width(720).height(405).fit("crop").url()}
              alt=""
              fill
              sizes="(min-width: 640px) 260px, 100vw"
              className="object-cover opacity-90"
            />
          )}
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex size-10 items-center justify-center rounded-sm bg-surface/95 text-neutral-900 transition-colors duration-150 group-hover:bg-primary-500 group-hover:text-white">
              <Play className="size-4 translate-x-px fill-current" aria-hidden />
            </span>
          </span>
          {duration && (
            <span className="absolute right-2 bottom-2 rounded-xs bg-neutral-900/90 px-1.5 py-0.5 text-[11px] leading-4 tabular-nums text-white">
              {duration}
            </span>
          )}
        </div>
      }
      meta={
        <>
          <span className="inline-flex items-center gap-1.5">
            <FileText className="size-3.5 shrink-0 text-neutral-400" strokeWidth={1.5} aria-hidden />
            Lesson <span className="tabular-nums">{result.label}</span>
          </span>
          {result.moduleTitle && (
            <>
              <span aria-hidden className="text-neutral-300">
                ·
              </span>
              <span className="inline-flex min-w-0 items-center gap-1.5">
                <FolderClosed
                  className="size-3.5 shrink-0 text-neutral-400"
                  strokeWidth={1.5}
                  aria-hidden
                />
                <span className="truncate">{result.moduleTitle}</span>
              </span>
            </>
          )}
          {result.momentLabel && (
            <>
              <span aria-hidden className="text-neutral-300">
                ·
              </span>
              <span className="inline-flex min-w-0 items-center gap-1.5 text-neutral-700">
                <CirclePlay className="size-3.5 shrink-0 text-primary-500" strokeWidth={1.5} aria-hidden />
                <span className="truncate">{result.momentLabel}</span>
              </span>
            </>
          )}
        </>
      }
      action={
        <>
          Watch from {startLabel}
          <ChevronRight className="size-4 shrink-0" strokeWidth={1.5} aria-hidden />
        </>
      }
    />
  );
}
