import { BarChart3, Clock, type LucideIcon, Users } from "lucide-react";
import { LessonBookmarkButton } from "@/components/lesson/lesson-bookmark-button";
import { formatCount, formatDuration, formatLevel } from "@/lib/format";

interface LessonHeaderProps {
  /** "5.1", derived from curriculum order. */
  label: string | null;
  title: string | null;
  /** First paragraph of the lesson notes; the schema has no summary field. */
  summary: string | null;
  durationSeconds: number | null;
  /** Level is a course-level field, surfaced here as the design shows it. */
  level: string | null;
  studentCount: number | null;
  lessonSlug: string;
}

export function LessonHeader({
  label,
  title,
  summary,
  durationSeconds,
  level,
  studentCount,
  lessonSlug,
}: LessonHeaderProps) {
  const duration = formatDuration(durationSeconds);
  const levelLabel = formatLevel(level);
  const students = formatCount(studentCount);

  const meta: { icon: LucideIcon; label: string }[] = [];
  if (duration) meta.push({ icon: Clock, label: duration });
  if (levelLabel) meta.push({ icon: BarChart3, label: levelLabel });
  if (students) meta.push({ icon: Users, label: `${students} students` });

  return (
    <header>
      {label && (
        <p className="text-small tabular-nums text-primary-500">Lesson {label}</p>
      )}

      <div className="mt-3 flex flex-wrap items-start justify-between gap-4">
        <h1 className="min-w-[280px] flex-1 text-heading-1 text-neutral-900 sm:text-display-1">
          {title}
        </h1>
        <LessonBookmarkButton lessonSlug={lessonSlug} />
      </div>

      {summary && <p className="mt-4 max-w-[58ch] text-body-lg text-neutral-600">{summary}</p>}

      {meta.length > 0 && (
        <ul className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
          {meta.map(({ icon: Icon, label: item }) => (
            <li
              key={item}
              className="inline-flex items-center gap-1.5 text-[13px] leading-5 whitespace-nowrap tabular-nums text-neutral-600"
            >
              <Icon className="size-3.5 shrink-0 text-neutral-400" strokeWidth={1.5} aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
