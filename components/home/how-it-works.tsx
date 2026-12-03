const steps = [
  {
    title: "Ask in plain English",
    copy: "Type the question you would ask a colleague. No keyword syntax, no query builder.",
  },
  {
    title: "Chapters first, transcript second",
    copy: "The search matches chapter markers first, then transcript lines when no chapter fits.",
  },
  {
    title: "Play from the exact second",
    copy: "A result opens the lesson with its video already at the moment that answers you.",
  },
];

export function HowItWorks() {
  return (
    <section className="border-t border-neutral-200 px-6 py-16 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-heading-2 text-neutral-900">How the search works</h2>

        <ol className="mt-10 grid gap-8 border-t border-neutral-200 pt-8 sm:grid-cols-3 sm:gap-10">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="group flex flex-col gap-2 border-t-2 border-transparent pt-3 transition-colors duration-200 hover:border-primary-500"
            >
              <span className="text-small font-medium tabular-nums text-neutral-400 transition-colors duration-200 group-hover:text-primary-500">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-[16px] leading-6 font-medium text-neutral-900">{step.title}</h3>
              <p className="text-body text-neutral-600">{step.copy}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
