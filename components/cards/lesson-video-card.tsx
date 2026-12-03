import { CirclePlay } from "lucide-react";
import { Card, CardFooter } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface LessonVideoCardProps {
  title: string;
  description: string;
  /** Lesson label derived from module/lesson order, e.g. "Lesson 5.1". */
  lessonLabel: string;
  /** Formatted timestamp of the matched moment, e.g. "12:45". */
  timestamp: string;
  href: string;
  className?: string;
}

export function LessonVideoCard({
  title,
  description,
  lessonLabel,
  timestamp,
  href,
  className,
}: LessonVideoCardProps) {
  return (
    <Card className={cn("gap-2", className)}>
      <span className="text-[12px] leading-4 text-neutral-500">Video</span>
      <h3 className="text-[16px] leading-6 font-medium text-neutral-900">{title}</h3>
      <p className="text-body text-neutral-600">{description}</p>
      <CardFooter>
        <span className="text-[13px] leading-5 tabular-nums text-neutral-500">
          {lessonLabel} · <span className="text-neutral-900">{timestamp}</span>
        </span>
        <a
          href={href}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xs text-[13px] leading-5 font-medium tabular-nums text-primary-500 transition-colors duration-150 hover:text-primary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
        >
          <CirclePlay className="size-3.5" strokeWidth={1.5} aria-hidden />
          Watch from {timestamp}
        </a>
      </CardFooter>
    </Card>
  );
}
