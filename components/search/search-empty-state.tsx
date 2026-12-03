import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { buttonClasses } from "@/components/ui/button";
import { coursesHref } from "@/lib/routes";

/**
 * The "can't find it?" strip. It closes the result list and doubles as the zero-result state, which
 * §11 requires to point at the full catalog.
 */
export function SearchEmptyState() {
  return (
    <div className="mt-2 flex flex-col items-start justify-between gap-4 rounded-lg border border-neutral-200 bg-primary-50 p-5 sm:flex-row sm:items-center sm:gap-8">
      <div className="min-w-0">
        <p className="text-[15px] leading-6 font-medium text-neutral-900">
          Can&rsquo;t find what you&rsquo;re looking for?
        </p>
        <p className="mt-1 text-body text-neutral-600">
          Try different keywords, or browse the full catalog.
        </p>
      </div>

      <Link
        href={coursesHref}
        className={buttonClasses({
          variant: "secondary",
          size: "lg",
          className: "w-full shrink-0 sm:w-auto",
        })}
      >
        Browse all courses
        <ArrowRight className="size-4" strokeWidth={1.5} aria-hidden />
      </Link>
    </div>
  );
}
