import { PageFrame } from "@/components/layout/page-frame";
import { SiteHeader } from "@/components/layout/site-header";
import { coursesHref } from "@/lib/routes";

export default function CoursesLoading() {
  return (
    <PageFrame>
      <SiteHeader activeHref={coursesHref} />

      <main className="flex flex-1 flex-col px-6 pt-8 pb-16 sm:px-8">
        <div className="mx-auto w-full max-w-5xl">
          <div className="h-4 w-24 rounded-xs bg-neutral-100" />

          <div className="mt-8 flex flex-wrap items-baseline justify-between gap-3">
            <div className="h-10 w-56 rounded-xs bg-neutral-100" />
            <div className="h-4 w-20 rounded-xs bg-neutral-100" />
          </div>

          <div className="mt-4 h-4 w-96 max-w-full rounded-xs bg-neutral-100" />

          <div className="mt-8 flex gap-6 border-b border-neutral-200 pb-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-4 w-20 rounded-xs bg-neutral-100" />
            ))}
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="flex flex-col gap-4 rounded-lg border border-neutral-200 bg-surface p-5"
              >
                <div className="size-14 rounded-sm bg-neutral-100" />
                <div className="h-5 w-3/4 rounded-xs bg-neutral-100" />
                <div className="h-4 w-full rounded-xs bg-neutral-100" />
                <div className="h-4 w-5/6 rounded-xs bg-neutral-100" />
                <div className="mt-2 h-4 w-2/3 rounded-xs bg-neutral-100" />
              </div>
            ))}
          </div>
        </div>
      </main>
    </PageFrame>
  );
}
