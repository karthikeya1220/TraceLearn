import type { ReactNode } from "react";
import { BarChart3, Clock, FolderClosed } from "lucide-react";
import { Card, CardFooter } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export type CourseCardLayout = "row" | "stacked";

export interface CourseCardInstructor {
  name?: string | null;
  photo?: string | null;
}

export interface CourseCardProps {
  title: string;
  description: string;
  level: string;
  duration: string;
  modules: string;
  category?: string | null;
  popular?: boolean | null;
  instructor?: CourseCardInstructor | null;
  /** Square cover art shown beside the title. */
  coverImage?: ReactNode;
  /** Square brand tile shown with the title (legacy alias for `coverImage`). */
  logo?: ReactNode;
  /** `row` puts the tile beside the title; `stacked` is the catalog card. */
  layout?: CourseCardLayout;
  className?: string;
}

type MetaProps = Pick<CourseCardProps, "level" | "duration" | "modules">;

function Meta({ level, duration, modules }: MetaProps) {
  const item = "inline-flex items-center gap-1.5 whitespace-nowrap text-[13px] leading-5 tabular-nums text-neutral-500";
  const icon = "size-3.5 shrink-0 text-neutral-400";

  return (
    <>
      {level && (
        <span className={item}>
          <BarChart3 className={icon} strokeWidth={1.5} aria-hidden />
          {level}
        </span>
      )}
      {duration && (
        <span className={item}>
          <Clock className={icon} strokeWidth={1.5} aria-hidden />
          {duration}
        </span>
      )}
      {modules && (
        <span className={item}>
          <FolderClosed className={icon} strokeWidth={1.5} aria-hidden />
          {modules}
        </span>
      )}
    </>
  );
}

export function CourseCard({
  title,
  description,
  level,
  duration,
  modules,
  category,
  popular,
  instructor,
  coverImage,
  logo,
  layout = "row",
  className,
}: CourseCardProps) {
  const tile = coverImage ?? logo ?? (
    <span className="flex size-full items-center justify-center bg-neutral-900 font-sans text-[22px] leading-none font-medium text-white">
      {title.charAt(0)}
    </span>
  );

  if (layout === "stacked") {
    return (
      <article
        className={cn(
          "group flex flex-1 flex-col gap-4 rounded-lg border border-neutral-200 bg-surface p-5 transition-[border-color,background-color] duration-150 hover:border-primary-300 hover:bg-primary-50/20",
          className,
        )}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="relative size-14 shrink-0 overflow-hidden rounded-sm border border-neutral-200">
            {tile}
          </div>
          {popular && <span className="text-[12px] leading-4 text-primary-500">Popular</span>}
        </div>

        <div className="flex flex-1 flex-col gap-2">
          <h3 className="text-[18px] leading-6 font-medium text-neutral-900 transition-colors duration-150 group-hover:text-primary-600">
            {title}
          </h3>
          <p className="text-body text-neutral-600 line-clamp-2">{description}</p>
        </div>

        <div className="mt-2 flex flex-col gap-2 border-t border-neutral-200 pt-3">
          {instructor?.name && (
            <span className="text-[13px] leading-5 text-neutral-600">{instructor.name}</span>
          )}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <Meta level={level} duration={duration} modules={modules} />
            {category && (
              <span className="text-[13px] leading-5 text-neutral-500">{category}</span>
            )}
          </div>
        </div>
      </article>
    );
  }

  return (
    <Card className={cn("gap-5", className)}>
      <div className="flex items-start gap-4">
        <div className="relative size-12 shrink-0 overflow-hidden rounded-sm border border-neutral-200">
          {tile}
        </div>
        <div className="min-w-0">
          <h3 className="text-heading-3 text-neutral-900">{title}</h3>
          <p className="mt-1 text-body text-neutral-600">{description}</p>
        </div>
      </div>
      <CardFooter className="justify-start gap-5 pt-0">
        <Meta level={level} duration={duration} modules={modules} />
      </CardFooter>
    </Card>
  );
}
