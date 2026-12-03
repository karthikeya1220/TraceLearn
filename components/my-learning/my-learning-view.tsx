"use client";

import Link from "next/link";
import Image from "next/image";
import { SignInButton, SignUpButton } from "@clerk/nextjs";
import { ArrowRight } from "lucide-react";
import type { COURSES_LIST_QUERY_RESULT } from "@/sanity.types";
import { Button, buttonClasses } from "@/components/ui/button";
import { useLearnerProgress } from "@/components/progress/progress-provider";
import { coursesHref, courseHref } from "@/lib/routes";
import { formatDuration, formatLevel, pluralize } from "@/lib/format";
import { urlFor } from "@/sanity/lib/image";

type Course = COURSES_LIST_QUERY_RESULT[number];

interface MyLearningViewProps {
  user: {
    firstName?: string | null;
    fullName?: string | null;
    imageUrl?: string | null;
  } | null;
  courses: Course[];
}

export function MyLearningView({ user, courses }: MyLearningViewProps) {
  const { completedLessons } = useLearnerProgress();

  // If user is signed out, prompt them to sign in to access and track their learning
  if (!user) {
    return (
      <div className="mt-10 rounded-lg border border-neutral-200 bg-surface p-8 sm:p-10">
        <h2 className="text-heading-2 text-neutral-900">Track your progress</h2>
        <p className="mt-3 max-w-lg text-body-lg text-neutral-600">
          Sign in to resume a course where you left off and keep your completed lessons across
          devices.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <SignInButton mode="modal">
            <Button>Sign in</Button>
          </SignInButton>
          <SignUpButton mode="modal">
            <Button variant="secondary">Create account</Button>
          </SignUpButton>
        </div>
      </div>
    );
  }

  const validCourses = courses.filter((c) => c.slug !== null);

  if (validCourses.length === 0) {
    return (
      <div className="mt-10 rounded-lg border border-neutral-200 bg-surface p-8">
        <p className="text-body-lg text-neutral-600">
          There are no courses published yet. The catalog will appear here once there are.
        </p>
        <Link href={coursesHref} className={buttonClasses({ className: "mt-6" })}>
          Browse courses
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-8 flex flex-col gap-10">
      <dl className="flex flex-wrap items-baseline gap-x-10 gap-y-4 border-y border-neutral-200 py-5">
        <div className="flex items-baseline gap-2">
          <dt className="text-small text-neutral-500">Courses</dt>
          <dd className="text-[18px] leading-6 tabular-nums text-neutral-900">
            {validCourses.length}
          </dd>
        </div>
        <div className="flex items-baseline gap-2">
          <dt className="text-small text-neutral-500">Lessons completed</dt>
          <dd className="text-[18px] leading-6 tabular-nums text-neutral-900">
            {completedLessons.size}
          </dd>
        </div>
      </dl>

      <div>
        <h2 className="text-heading-3 text-neutral-900">In progress</h2>
        <ul className="mt-4 divide-y divide-neutral-200 border-y border-neutral-200">
          {validCourses.map((course) => (
            <li key={course._id}>
              <div className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:gap-5">
                <div className="relative size-14 shrink-0 overflow-hidden rounded-sm border border-neutral-200">
                  {course.coverImage?.asset ? (
                    <Image
                      src={urlFor(course.coverImage).width(112).height(112).fit("crop").url()}
                      alt={course.coverImage.alt ?? ""}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  ) : (
                    <span className="flex size-full items-center justify-center bg-neutral-900 text-[18px] font-medium text-white">
                      {course.title?.charAt(0) ?? "C"}
                    </span>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-[16px] leading-6 font-medium text-neutral-900">
                    {course.title}
                  </h3>
                  <p className="mt-1 text-[13px] leading-5 text-neutral-500">
                    {formatLevel(course.level)} · {pluralize(course.lessonCount ?? 0, "lesson")} ·{" "}
                    {formatDuration(course.durationSeconds)}
                  </p>
                </div>

                <Link
                  href={courseHref(course.slug as string)}
                  className={buttonClasses({
                    variant: "secondary",
                    className: "h-9 shrink-0 self-start px-3 sm:self-auto",
                  })}
                >
                  Open
                  <ArrowRight className="size-3.5" strokeWidth={1.5} aria-hidden />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
