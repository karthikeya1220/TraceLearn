import type { ComponentPropsWithoutRef } from "react";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

export type SearchInputSize = "md" | "lg";

interface SearchInputProps extends Omit<ComponentPropsWithoutRef<"input">, "className" | "type" | "size"> {
  /** Accessible label; visually hidden by default. */
  label?: string;
  /** Keyboard hint shown on the right, e.g. "⌘ K". Pass null to hide it. */
  shortcut?: string | null;
  /** `lg` is the hero field: taller, roomier. */
  size?: SearchInputSize;
  className?: string;
}

const fields: Record<SearchInputSize, string> = {
  md: "h-11 gap-3 px-4",
  lg: "h-14 gap-4 px-5",
};

const icons: Record<SearchInputSize, string> = {
  md: "size-4",
  lg: "size-5",
};

const inputs: Record<SearchInputSize, string> = {
  md: "text-body",
  lg: "text-body-lg",
};

export function SearchInput({
  id = "search",
  label = "Search",
  placeholder = "Search lessons",
  shortcut = "⌘ K",
  size = "md",
  className,
  ...props
}: SearchInputProps) {
  return (
    <div className={cn("w-full", className)}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <div
        className={cn(
          "flex items-center rounded-md border border-neutral-300 bg-surface transition-colors duration-150 focus-within:border-primary-500 focus-within:ring-2 focus-within:ring-primary-500/15",
          fields[size],
        )}
      >
        <Search
          className={cn("shrink-0 text-neutral-500", icons[size])}
          strokeWidth={1.5}
          aria-hidden
        />
        <input
          id={id}
          type="search"
          placeholder={placeholder}
          className={cn(
            "min-w-0 flex-1 bg-transparent text-neutral-900 placeholder:text-neutral-500 focus:outline-none",
            inputs[size],
          )}
          {...props}
        />
        {shortcut && (
          <kbd
            className={cn(
              "hidden shrink-0 rounded-sm border border-neutral-200 bg-neutral-50 px-2 py-1 font-sans text-[11px] leading-4 text-neutral-500 sm:block",
            )}
          >
            {shortcut}
          </kbd>
        )}
      </div>
    </div>
  );
}
