import { Check, Lightbulb } from "lucide-react";

interface LessonKeyPointsProps {
  points: string[];
}

/** The "In this lesson you will" checklist. */
export function LessonKeyPoints({ points }: LessonKeyPointsProps) {
  return (
    <section aria-labelledby="lesson-key-points">
      <h2 id="lesson-key-points" className="text-[15px] leading-6 font-medium text-neutral-900">
        In this lesson you will
      </h2>
      <ul className="mt-4 flex flex-col gap-3">
        {points.map((point) => (
          <li key={point} className="flex items-start gap-3 text-[15px] leading-6 text-neutral-700">
            <Check className="mt-1 size-4 shrink-0 text-primary-500" strokeWidth={1.5} aria-hidden />
            {point}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** The tinted pro tip panel. */
export function LessonProTip({ tip }: { tip: string }) {
  return (
    <aside className="flex gap-4 rounded-md border border-primary-100 bg-primary-50 p-5">
      <Lightbulb className="mt-0.5 size-5 shrink-0 text-primary-500" strokeWidth={1.5} aria-hidden />
      <div className="min-w-0">
        <h2 className="text-[15px] leading-6 font-medium text-neutral-900">Pro tip</h2>
        <p className="mt-1 text-[15px] leading-[26px] text-neutral-700">{tip}</p>
      </div>
    </aside>
  );
}
