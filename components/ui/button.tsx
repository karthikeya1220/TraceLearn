import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "tertiary" | "text";
export type ButtonSize = "xl" | "lg" | "md";

const base =
  "inline-flex items-center justify-center gap-2 rounded-md font-sans font-medium whitespace-nowrap " +
  "transition-colors duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 " +
  "focus-visible:ring-primary-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background " +
  "disabled:cursor-not-allowed disabled:active:scale-100";

const sizes: Record<ButtonSize, string> = {
  /** Hero call to action. */
  xl: "h-12 gap-2.5 px-5 text-[15px]",
  lg: "h-11 px-4 text-[14px]",
  md: "h-9 px-3 text-[14px]",
};

const variants: Record<ButtonVariant, string> = {
  primary: "bg-primary-500 text-white hover:bg-primary-600 active:bg-primary-700",
  secondary:
    "border border-neutral-300 bg-surface text-neutral-900 hover:border-neutral-400 hover:bg-neutral-50",
  tertiary:
    "border border-transparent bg-neutral-100 text-neutral-900 hover:bg-neutral-200/70",
  text: "px-0 text-primary-500 hover:text-primary-600",
};

/** Applied statically so the design system sheet can show the hover row. */
const hoverStatic: Record<ButtonVariant, string> = {
  primary: "bg-primary-600",
  secondary: "bg-neutral-50",
  tertiary: "bg-neutral-200/70",
  text: "text-primary-600",
};

const disabledVariants: Record<ButtonVariant, string> = {
  primary: "bg-primary-200 text-white",
  secondary: "border-neutral-200 text-neutral-400",
  tertiary: "bg-neutral-100 text-neutral-400",
  text: "text-primary-200",
};

/**
 * Button appearance as a class string, for elements that cannot be a `Button`/`ButtonLink` —
 * chiefly `next/link`, which must render its own anchor to keep prefetching.
 */
export function buttonClasses({
  variant = "primary",
  size = "lg",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return cn(base, sizes[size], variants[variant], className);
}

interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Icon rendered after the label. */
  icon?: ReactNode;
  /** Renders the hover appearance without a pointer, for documentation. */
  hovered?: boolean;
  children: ReactNode;
  className?: string;
}

type ButtonProps = ButtonBaseProps &
  Omit<ComponentPropsWithoutRef<"button">, "children" | "className">;

export function Button({
  variant = "primary",
  size = "lg",
  icon,
  hovered = false,
  disabled = false,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled}
      className={cn(
        base,
        sizes[size],
        variants[variant],
        disabled && disabledVariants[variant],
        hovered && !disabled && hoverStatic[variant],
        className,
      )}
      {...props}
    >
      {children}
      {icon}
    </button>
  );
}

type ButtonLinkProps = ButtonBaseProps &
  Omit<ComponentPropsWithoutRef<"a">, "children" | "className">;

export function ButtonLink({
  variant = "primary",
  size = "lg",
  icon,
  hovered = false,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <a
      className={cn(base, sizes[size], variants[variant], hovered && hoverStatic[variant], className)}
      {...props}
    >
      {children}
      {icon}
    </a>
  );
}
