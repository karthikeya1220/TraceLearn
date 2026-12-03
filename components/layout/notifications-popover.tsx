"use client";

import { useEffect, useRef, useState } from "react";
import { Bell } from "lucide-react";

/**
 * Presentational only (AGENTS.md §7): there is no notification store, so this
 * shows an honest empty state rather than invented messages.
 */
export function NotificationsPopover() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-label="Notifications"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="rounded-xs text-neutral-600 transition-colors duration-150 hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
      >
        <Bell className="size-5" strokeWidth={1.5} aria-hidden />
      </button>

      {open && (
        <div className="absolute right-0 z-50 mt-3 w-72 rounded-lg border border-neutral-200 bg-surface p-4 shadow-md">
          <p className="text-[14px] font-medium text-neutral-900">Notifications</p>
          <p className="mt-2 text-body text-neutral-500">
            Nothing new. Announcements about new courses and lessons will appear here.
          </p>
        </div>
      )}
    </div>
  );
}
