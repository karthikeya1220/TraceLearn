import type { Metadata } from "next";
import { currentUser } from "@clerk/nextjs/server";
import { PageFrame } from "@/components/layout/page-frame";
import { SiteHeader } from "@/components/layout/site-header";
import { Breadcrumbs } from "@/components/nav/breadcrumbs";
import { MyLearningView } from "@/components/my-learning/my-learning-view";
import { myLearningHref } from "@/lib/routes";
import { CACHE_TAGS, sanityFetch } from "@/sanity/lib/fetch";
import { COURSES_LIST_QUERY } from "@/sanity/lib/queries";

export const metadata: Metadata = {
  title: "My Learning",
  description: "Your enrolled courses, active lessons, and learning progress on TraceLearn.",
};

export default async function MyLearningPage() {
  const clerkUser = await currentUser();

  const user = clerkUser
    ? {
        firstName: clerkUser.firstName,
        fullName: clerkUser.fullName,
        imageUrl: clerkUser.imageUrl,
      }
    : null;

  const courses = await sanityFetch({
    query: COURSES_LIST_QUERY,
    tags: [CACHE_TAGS.course, CACHE_TAGS.lesson],
  });

  return (
    <PageFrame>
      <SiteHeader activeHref={myLearningHref} />

      <main className="flex flex-1 flex-col px-6 pt-8 pb-16 sm:px-8">
        <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col">
          <Breadcrumbs items={[{ label: "My learning" }]} />

          <div className="mt-8">
            <h1 className="text-heading-1 text-neutral-900 sm:text-display-2">My learning</h1>
            <p className="mt-3 max-w-xl text-body-lg text-neutral-600">
              {user
                ? "Your courses and the lessons you have completed."
                : "Sign in to keep your progress across devices."}
            </p>
          </div>

          <MyLearningView user={user} courses={courses} />
        </div>
      </main>
    </PageFrame>
  );
}
