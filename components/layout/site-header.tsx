import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import { Navbar } from "@/components/nav/navbar";
import { NotificationsPopover } from "@/components/layout/notifications-popover";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SiteHeaderProps {
  /** href of the nav link to mark as current. */
  activeHref?: string;
  className?: string;
}

export function SiteHeader({ activeHref, className }: SiteHeaderProps) {
  return (
    <header
      className={cn(
        "flex min-h-16 flex-wrap items-center justify-between gap-4 border-b border-neutral-200 px-6 py-3 sm:px-8",
        className,
      )}
    >
      <Navbar activeHref={activeHref} />
      <div className="ml-auto flex items-center gap-4">
        <Show when="signed-in">
          <NotificationsPopover />
          <UserButton
            appearance={{ elements: { avatarBox: "size-8 rounded-full border border-neutral-200" } }}
          />
        </Show>
        <Show when="signed-out">
          <SignInButton mode="modal">
            <button
              type="button"
              className="rounded-xs text-[14px] text-neutral-600 transition-colors duration-150 hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
            >
              Sign in
            </button>
          </SignInButton>
          <SignUpButton mode="modal">
            <Button size="md">Sign up</Button>
          </SignUpButton>
        </Show>
      </div>
    </header>
  );
}
