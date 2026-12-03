import { ExternalLink } from "lucide-react";
import { Card, CardFooter } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface LessonCardProps {
  title: string;
  description: string;
  /** Module label derived from order, e.g. "Module 5". */
  moduleLabel: string;
  href: string;
  className?: string;
}

export function LessonCard({ title, description, moduleLabel, href, className }: LessonCardProps) {
  return (
    <Card className={cn("gap-2", className)}>
      <span className="text-[12px] leading-4 text-primary-500">Lesson</span>
      <h3 className="text-[16px] leading-6 font-medium text-neutral-900">{title}</h3>
      <p className="text-body text-neutral-600">{description}</p>
      <CardFooter>
        <span className="text-[13px] leading-5 tabular-nums text-neutral-500">{moduleLabel}</span>
        <a
          href={href}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xs text-[13px] leading-5 font-medium text-primary-500 transition-colors duration-150 hover:text-primary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
        >
          View lesson
          <ExternalLink className="size-3.5" strokeWidth={1.5} aria-hidden />
        </a>
      </CardFooter>
    </Card>
  );
}
