"use client";

import {
  Code2,
  ExternalLink,
  FileText,
  FolderGit2,
  type LucideIcon,
  Presentation,
} from "lucide-react";
import posthog from "posthog-js";

type ResourceType = "code" | "link" | "pdf" | "repo" | "slides";

interface Resource {
  _key: string;
  type: ResourceType | null;
  title: string | null;
  description: string | null;
  url: string | null;
}

interface LessonResourcesProps {
  resources: Resource[];
  lessonSlug: string;
}

const icons: Record<ResourceType, LucideIcon> = {
  code: Code2,
  link: FileText,
  pdf: FileText,
  repo: FolderGit2,
  slides: Presentation,
};

/**
 * The resources grid. A separate card from `components/cards/resource-card.tsx`, which is the
 * search-result composition (type + size footer) and carries data a lesson resource does not have.
 */
export function LessonResources({ resources, lessonSlug }: LessonResourcesProps) {
  // Only https links are rendered — the URL comes from content.
  const linkable = resources.filter((resource) => resource.url?.startsWith("https://"));
  if (linkable.length === 0) return null;

  return (
    <section aria-labelledby="lesson-resources">
      <h2 id="lesson-resources" className="text-[15px] leading-6 font-medium text-neutral-900">
        Resources
      </h2>

      <ul className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {linkable.map((resource) => {
          const Icon = icons[resource.type ?? "link"] ?? FileText;

          return (
            <li key={resource._key}>
              <a
                href={resource.url as string}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  posthog.capture("lesson_resource_clicked", {
                    lesson_slug: lessonSlug,
                    resource_type: resource.type,
                    resource_title: resource.title,
                  })
                }
                className="flex h-full flex-col gap-3 rounded-md border border-neutral-200 bg-surface p-4 transition-colors duration-150 hover:border-neutral-300 hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
              >
                <span className="flex items-start gap-3">
                  <Icon className="mt-0.5 size-4 shrink-0 text-neutral-500" strokeWidth={1.5} aria-hidden />
                  <span className="min-w-0 text-[13px] leading-5 font-medium text-neutral-900">
                    {resource.title}
                  </span>
                  <ExternalLink
                    className="ml-auto size-3.5 shrink-0 text-neutral-400"
                    strokeWidth={1.5}
                    aria-hidden
                  />
                </span>

                <span className="text-[13px] leading-5 text-neutral-500">
                  {resource.description}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
