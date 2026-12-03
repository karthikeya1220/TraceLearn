import { ChevronRight, ExternalLink, FileText } from "lucide-react";
import { ResultCard } from "@/components/search/result-card";
import type { SearchResultContext } from "@/lib/analytics/search-result-context";
import type { LessonSearchResult } from "@/lib/search/types";

/** The label is positional ("5.1"), so the module number is its first segment. */
function moduleNumber(label: string) {
  return label.split(".")[0];
}

/**
 * A lesson matched on its own topic (AGENTS.md §11): key points on the left, the lesson page as the
 * action. No timestamp — nothing here is a moment.
 */
export function LessonResultCard({
  result,
  context,
}: {
  result: LessonSearchResult;
  context: SearchResultContext;
}) {
  const keyPoints = result.keyPoints.slice(0, 3);

  return (
    <ResultCard
      href={result.href}
      result={result}
      context={context}
      courseTitle={result.courseTitle}
      courseIconRef={result.courseIconRef}
      badge={{ variant: "lesson", label: "Lesson" }}
      title={result.lessonTitle}
      description={result.reason}
      media={
        // 16:9 of the 260px column is the floor, not the ceiling: the panel matches a video
        // thumbnail's height when the key points are short and grows rather than clipping them
        // when they are not.
        <div className="flex w-full flex-col gap-3 rounded-md border border-neutral-200 bg-neutral-50 p-4 sm:min-h-37">
          <FileText className="size-4 shrink-0 text-neutral-500" strokeWidth={1.5} aria-hidden />

          {keyPoints.length > 0 && (
            <ul className="flex min-w-0 flex-col gap-1.5">
              {keyPoints.map((point) => (
                <li
                  key={point}
                  className="flex min-w-0 items-start gap-2 text-[12px] leading-4 text-neutral-700"
                >
                  <span className="mt-1.5 size-1 shrink-0 bg-neutral-400" aria-hidden />
                  <span className="line-clamp-2">{point}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      }
      meta={<span>Module {moduleNumber(result.label)}</span>}
      action={
        <>
          View lesson
          <ExternalLink className="size-3.5 shrink-0" strokeWidth={1.5} aria-hidden />
          <ChevronRight className="size-4 shrink-0" strokeWidth={1.5} aria-hidden />
        </>
      }
    />
  );
}
