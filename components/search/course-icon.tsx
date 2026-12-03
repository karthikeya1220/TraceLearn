import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import { cn } from "@/lib/utils";

interface CourseIconProps {
  /** Sanity asset ref for the course cover. Falls back to an initial tile when absent. */
  iconRef: string | null;
  courseTitle: string;
  className?: string;
}

/** The small square course tile shown beside the course name on every search result. */
export function CourseIcon({ iconRef, courseTitle, className }: CourseIconProps) {
  const classes = cn(
    "size-5 shrink-0 overflow-hidden rounded-xs border border-neutral-200",
    className,
  );

  if (!iconRef) {
    return (
      <span
        aria-hidden
        className={cn(
          classes,
          "flex items-center justify-center bg-neutral-900 text-[10px] leading-none font-medium text-white",
        )}
      >
        {courseTitle.charAt(0)}
      </span>
    );
  }

  return (
    <Image
      src={urlFor(iconRef).width(48).height(48).fit("crop").url()}
      alt=""
      width={40}
      height={40}
      className={cn(classes, "object-cover")}
    />
  );
}
