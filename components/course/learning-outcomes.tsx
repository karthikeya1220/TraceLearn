import {
  Code,
  Gauge,
  Layers,
  type LucideIcon,
  Puzzle,
  Rocket,
  Shield,
  Sparkles,
  Workflow,
} from "lucide-react";
import type { COURSE_BY_SLUG_QUERY_RESULT } from "@/sanity.types";

type Course = NonNullable<COURSE_BY_SLUG_QUERY_RESULT>;
type Outcome = NonNullable<Course["learningOutcomes"]>[number];

/** Mirrors the icon list in `studio/schemaTypes/objects/learningOutcome.ts`. */
const icons: Record<NonNullable<Outcome["icon"]>, LucideIcon> = {
  sparkles: Sparkles,
  layers: Layers,
  code: Code,
  rocket: Rocket,
  shield: Shield,
  gauge: Gauge,
  puzzle: Puzzle,
  workflow: Workflow,
};

interface LearningOutcomesProps {
  outcomes: Outcome[];
}

/** The "What you'll learn" panel: a hairline panel holding a two-column list. */
export function LearningOutcomes({ outcomes }: LearningOutcomesProps) {
  return (
    <section aria-labelledby="what-youll-learn" className="rounded-lg border border-neutral-200 p-6 sm:p-8">
      <h2 id="what-youll-learn" className="text-heading-1 text-neutral-900">
        What you&rsquo;ll learn
      </h2>

      <ul className="mt-8 grid gap-x-10 gap-y-8 md:grid-cols-2">
        {outcomes.map((outcome) => {
          const Icon = icons[outcome.icon ?? "sparkles"] ?? Sparkles;

          return (
            <li key={outcome._key} className="flex items-start gap-5">
              <Icon className="mt-0.5 size-7 shrink-0 text-primary-500" strokeWidth={1.25} aria-hidden />
              <div className="min-w-0">
                <h3 className="text-[16px] leading-6 font-medium text-neutral-900">
                  {outcome.title}
                </h3>
                {outcome.description && (
                  <p className="mt-1.5 text-body text-neutral-600">{outcome.description}</p>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
