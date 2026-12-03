import { BarChart3, Clock, FileText, type LucideIcon, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { COURSE_BY_SLUG_QUERY_RESULT } from "@/sanity.types";
import { Badge } from "@/components/ui/badge";
import { CourseHeroActions } from "@/components/course/course-hero-actions";
import { urlFor } from "@/sanity/lib/image";
import { formatCount, formatDuration, formatLevel, pluralize } from "@/lib/format";
import { instructorHref } from "@/lib/routes";

type Course = NonNullable<COURSE_BY_SLUG_QUERY_RESULT>;

interface CourseHeroProps {
  course: Course;
  /** First lesson of the course, or null when the curriculum is empty. */
  continueHref: string | null;
}

/** Cover art, marketing copy, the derived meta row, and the two calls to action. */
export function CourseHero({ course, continueHref }: CourseHeroProps) {
  const level = formatLevel(course.level);
  const duration = formatDuration(course.durationSeconds);
  const modules = course.moduleCount ? pluralize(course.moduleCount, "module") : null;
  const students = formatCount(course.studentCount);
  const instructor = course.instructorDetail;

  const meta: { icon: LucideIcon; label: string }[] = [];
  if (level) meta.push({ icon: BarChart3, label: level });
  if (duration) meta.push({ icon: Clock, label: duration });
  if (modules) meta.push({ icon: FileText, label: modules });
  if (students) meta.push({ icon: Users, label: `${students} students` });

  return (
    <div className="flex flex-col gap-8 lg:flex-row lg:gap-14">
      {course.coverImage?.asset && (
        <Image
          src={urlFor(course.coverImage).width(560).height(656).fit("crop").url()}
          alt={course.coverImage.alt ?? ""}
          width={280}
          height={328}
          priority
          className="h-[328px] w-full max-w-[280px] shrink-0 rounded-lg border border-neutral-200 object-cover"
        />
      )}

      <div className="min-w-0 flex-1">
        {course.popular && <Badge variant="popular">Popular</Badge>}

        <h1 className="mt-4 text-heading-1 text-neutral-900 sm:text-display-2 lg:text-display-1">
          {course.title}
        </h1>

        {course.summary && (
          <p className="mt-4 max-w-[52ch] text-body-lg text-neutral-600">{course.summary}</p>
        )}

        {instructor && instructor.name && instructor.slug && (
          <Link
            href={instructorHref(instructor.slug)}
            className="mt-6 inline-flex items-center gap-3 rounded-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
          >
            {instructor.photo?.asset ? (
              <Image
                src={urlFor(instructor.photo).width(72).height(72).fit("crop").url()}
                alt=""
                width={32}
                height={32}
                className="size-8 rounded-full border border-neutral-200 object-cover"
              />
            ) : (
              <span className="flex size-8 items-center justify-center rounded-full bg-neutral-100 text-[12px] font-medium text-neutral-700">
                {instructor.name.charAt(0)}
              </span>
            )}
            <span className="text-body text-neutral-600">
              Taught by <span className="text-neutral-900">{instructor.name}</span>
            </span>
          </Link>
        )}

        {meta.length > 0 && (
          <ul className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
            {meta.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="inline-flex items-center gap-1.5 text-[13px] leading-5 whitespace-nowrap tabular-nums text-neutral-600"
              >
                <Icon className="size-3.5 shrink-0 text-neutral-400" strokeWidth={1.5} aria-hidden />
                {label}
              </li>
            ))}
          </ul>
        )}

        <CourseHeroActions continueHref={continueHref} courseSlug={course.slug ?? ""} />
      </div>
    </div>
  );
}
