import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { CourseGrid } from "@/components/cards/course-grid";
import { ChartDecoration } from "@/components/home/chart-decoration";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { PageFrame } from "@/components/layout/page-frame";
import { SiteHeader } from "@/components/layout/site-header";
import { coursesHref } from "@/lib/routes";
import { CACHE_TAGS, sanityFetch } from "@/sanity/lib/fetch";
import { COURSES_LIST_QUERY } from "@/sanity/lib/queries";

/** The section is a preview beside "View all courses", so it shows the first row only. */
const FEATURED_COURSE_COUNT = 3;

export default async function Home() {
  const courses = await sanityFetch({
    query: COURSES_LIST_QUERY,
    tags: [CACHE_TAGS.course, CACHE_TAGS.lesson],
  });

  return (
    <PageFrame>
      <SiteHeader />

      <main className="flex flex-1 flex-col">
        <Hero />

        <section className="border-t border-neutral-200 px-6 pt-12 pb-16 sm:px-8">
          <div className="mx-auto max-w-5xl">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <h2 className="text-heading-2 text-neutral-900">All courses</h2>
              <Link
                href={coursesHref}
                className="inline-flex items-center gap-1.5 rounded-xs text-[14px] text-primary-500 transition-colors duration-150 hover:text-primary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
              >
                View all {courses.length} courses
                <ArrowRight className="size-4" strokeWidth={1.5} aria-hidden />
              </Link>
            </div>

            <div className="mt-8">
              <CourseGrid courses={courses} limit={FEATURED_COURSE_COUNT} />
            </div>
          </div>
        </section>

        <HowItWorks />

        <div className="border-t border-neutral-200 px-6 py-6 sm:px-8">
          <p className="mx-auto flex max-w-5xl items-center justify-center gap-3 text-body text-neutral-600">
            <span aria-hidden className="h-3 w-0.5 bg-primary-500" />
            New courses and lessons are added every week
          </p>
        </div>

        <ChartDecoration />
      </main>
    </PageFrame>
  );
}
