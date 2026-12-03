import Link from "next/link";
import { searchHref } from "@/lib/routes";
import { cn } from "@/lib/utils";

export const SUGGESTED_SEARCHES = [
  "Server Actions",
  "Data fetching and caching",
  "State management",
  "Routing and layouts",
  "Styling architecture",
];

interface SearchSuggestionsProps {
  variant?: "hero" | "page";
  className?: string;
}

export function SearchSuggestions({ variant = "hero", className }: SearchSuggestionsProps) {
  const isHero = variant === "hero";

  return (
    <div className={cn("flex flex-wrap items-center gap-x-3 gap-y-2", className)}>
      <span className={cn("text-[13px] leading-5", isHero ? "text-white/80" : "text-neutral-500")}>
        Try
      </span>
      {SUGGESTED_SEARCHES.map((query) => (
        <Link
          key={query}
          href={searchHref(query)}
          className={cn(
            "rounded-xs text-[13px] leading-5 underline underline-offset-4 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
            isHero
              ? "text-white/90 decoration-white/40 hover:text-white focus-visible:ring-white"
              : "text-neutral-700 decoration-neutral-300 hover:text-primary-600 hover:decoration-primary-300 focus-visible:ring-primary-500",
          )}
        >
          {query}
        </Link>
      ))}
    </div>
  );
}
