import Link from "next/link";
import { coursesHref } from "@/lib/routes";
import { cn } from "@/lib/utils";

export interface CategoryItem {
  _id: string;
  title: string | null;
  slug: string | null;
  courseCount: number | null;
}

interface CategoryFilterProps {
  categories: CategoryItem[];
  activeCategory: string | null;
  totalCourses: number;
}

export function CategoryFilter({
  categories,
  activeCategory,
  totalCourses,
}: CategoryFilterProps) {
  const items = [
    { id: "all", title: "All", slug: null, count: totalCourses },
    ...categories
      .filter((category) => category.slug !== null)
      .map((category) => ({
        id: category._id,
        title: category.title ?? category.slug ?? "",
        slug: category.slug,
        count: category.courseCount,
      })),
  ];

  return (
    <div className="-mx-6 overflow-x-auto border-b border-neutral-200 px-6 sm:mx-0 sm:px-0">
      <ul className="flex min-w-max items-center gap-6">
        {items.map((item) => {
          const isActive = item.slug === activeCategory || (!item.slug && !activeCategory);
          return (
            <li key={item.id}>
              <Link
                href={item.slug ? `${coursesHref}?category=${item.slug}` : coursesHref}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "-mb-px flex items-center gap-2 border-b py-3 text-[14px] leading-5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2",
                  isActive
                    ? "border-neutral-900 text-neutral-900"
                    : "border-transparent text-neutral-500 hover:text-neutral-900",
                )}
              >
                {item.title}
                {typeof item.count === "number" && item.count > 0 && (
                  <span className="text-[12px] leading-4 tabular-nums text-neutral-400">
                    {item.count}
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
