import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { TimecodeSpecimen } from "@/components/home/timecode-specimen";
import { SearchForm } from "@/components/search/search-form";
import { buttonClasses } from "@/components/ui/button";
import { coursesHref, searchHref } from "@/lib/routes";

const SAMPLE_QUERIES = ["use cache", "Server Actions", "Streaming SSR"];

export function Hero() {
  return (
    <section className="px-6 pt-12 pb-14 sm:px-8 sm:pt-16 sm:pb-16 lg:pt-20 lg:pb-20">
      <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="animate-fade-rise flex flex-col items-start text-left lg:col-span-7">
          <p className="kicker">Intelligent learning</p>

          <h1 className="mt-4 text-display-2 text-neutral-900 sm:text-display-1 lg:text-display-0">
            Search your learning
            <br className="hidden sm:block" /> in plain English.
          </h1>

          <p className="mt-5 max-w-xl text-body-lg text-neutral-600">
            TraceLearn understands what you want to learn and finds the exact lesson across every
            course, down to the second it is taught.
          </p>

          <div className="mt-7 w-full max-w-xl">
            <SearchForm
              id="hero-quick-search"
              size="lg"
              label="Search lessons"
              placeholder="Search lessons"
              className="w-full"
            />

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="text-[12px] leading-4 text-neutral-500">Try:</span>
              {SAMPLE_QUERIES.map((query) => (
                <Link
                  key={query}
                  href={searchHref(query)}
                  className="rounded-sm border border-neutral-200 bg-surface px-2.5 py-1 text-[12px] leading-4 text-neutral-700 transition-[border-color,color,background-color] duration-150 hover:border-primary-300 hover:bg-primary-50/60 hover:text-primary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
                >
                  {query}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Link
              href={coursesHref}
              className={buttonClasses({
                size: "xl",
                className: "w-full gap-2 sm:w-auto",
              })}
            >
              Explore courses
              <ArrowRight className="size-4" strokeWidth={1.5} aria-hidden />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <TimecodeSpecimen />
        </div>
      </div>
    </section>
  );
}
