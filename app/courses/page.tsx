import type { Metadata } from "next";
import Link from "next/link";
import { ViewTracker } from "@/components/analytics/view-tracker";
import { CourseGrid } from "@/components/cards/course-grid";
import { CategoryFilter } from "@/components/course/category-filter";
import { ChartDecoration } from "@/components/home/chart-decoration";
import { PageFrame } from "@/components/layout/page-frame";
import { SiteHeader } from "@/components/layout/site-header";
import { Breadcrumbs } from "@/components/nav/breadcrumbs";
import { ANALYTICS_EVENTS } from "@/lib/analytics/events";
import { pluralize } from "@/lib/format";
import { coursesHref } from "@/lib/routes";
import { CACHE_TAGS, sanityFetch } from "@/sanity/lib/fetch";
import { CATEGORIES_LIST_QUERY, COURSES_LIST_QUERY } from "@/sanity/lib/queries";

export const metadata: Metadata = {
  title: "All courses",
  description: "Every course on TraceLearn, from first principles to production.",
};

interface CoursesPageProps {
  searchParams: Promise<{ category?: string | string[] }>;
}

export default async function CoursesPage({ searchParams }: CoursesPageProps) {
  const params = await searchParams;
  const rawCat = Array.isArray(params.category) ? params.category[0] : params.category;
  const activeCategory = rawCat?.trim() || null;

  const [courses, categories] = await Promise.all([
    sanityFetch({
      query: COURSES_LIST_QUERY,
      tags: [CACHE_TAGS.course, CACHE_TAGS.lesson],
    }),
    sanityFetch({
      query: CATEGORIES_LIST_QUERY,
      tags: [CACHE_TAGS.course],
    }),
  ]);

  const filteredCourses = activeCategory
    ? courses.filter((course) => course.category?.slug === activeCategory)
    : courses;

  return (
    <PageFrame>
      <SiteHeader activeHref={coursesHref} />

      <ViewTracker
        event={ANALYTICS_EVENTS.catalogViewed}
        properties={{ course_count: courses.length, filtered_count: filteredCourses.length }}
      />

      <main className="flex flex-1 flex-col px-6 pt-8 pb-16 sm:px-8">
        <div className="mx-auto w-full max-w-5xl">
          <Breadcrumbs items={[{ label: "All courses" }]} />

          <div className="mt-8 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <h1 className="text-heading-1 text-neutral-900 sm:text-display-2">All courses</h1>
            {courses.length > 0 && (
              <p className="text-[13px] leading-5 tabular-nums text-neutral-500">
                {pluralize(filteredCourses.length, "course")}
              </p>
            )}
          </div>

          <p className="mt-3 max-w-xl text-body-lg text-neutral-600">
            In-depth engineering courses taught from first principles, each with timestamped video
            lessons and written notes.
          </p>

          {categories.length > 0 && (
            <div className="mt-8">
              <CategoryFilter
                categories={categories}
                activeCategory={activeCategory}
                totalCourses={courses.length}
              />
            </div>
          )}

          {filteredCourses.length > 0 ? (
            <div className="mt-8">
              <CourseGrid courses={filteredCourses} />
            </div>
          ) : (
            <div className="mt-10 rounded-lg border border-neutral-200 bg-surface p-8">
              <h2 className="text-heading-3 text-neutral-900">No courses in this category</h2>
              <p className="mt-2 max-w-md text-body text-neutral-600">
                Nothing has been published under this topic yet. The full catalog is still here.
              </p>
              <Link
                href={coursesHref}
                className="mt-6 inline-flex rounded-xs text-[14px] font-medium text-primary-500 transition-colors duration-150 hover:text-primary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
              >
                View all courses
              </Link>
            </div>
          )}
        </div>
      </main>

      <ChartDecoration />
    </PageFrame>
  );
}
