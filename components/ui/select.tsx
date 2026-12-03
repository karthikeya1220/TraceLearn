import type { ComponentPropsWithoutRef } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends Omit<ComponentPropsWithoutRef<"select">, "className" | "children"> {
  options: SelectOption[];
  /** Accessible label; visually hidden by default. */
  label?: string;
  className?: string;
}

export function Select({ id = "select", label = "Sort by", options, className, ...props }: SelectProps) {
  return (
    <div className={cn("relative w-full", className)}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <select
        id={id}
        className="h-11 w-full appearance-none rounded-md border border-neutral-300 bg-surface px-3 pr-9 text-body text-neutral-900 transition-colors duration-150 hover:border-neutral-400 focus:border-primary-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/15"
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-neutral-500"
        strokeWidth={1.5}
        aria-hidden
      />
    </div>
  );
}
