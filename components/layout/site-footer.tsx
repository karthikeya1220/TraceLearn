import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { coursesHref, myLearningHref, searchHref } from "@/lib/routes";

const links = [
  { label: "All courses", href: coursesHref },
  { label: "My learning", href: myLearningHref },
  { label: "Search lessons", href: searchHref("") },
];

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-neutral-200 px-6 py-12 sm:px-8">
      <div className="flex flex-col justify-between gap-10 sm:flex-row sm:items-start">
        <div className="flex max-w-sm flex-col gap-3">
          <Link
            href="/"
            className="w-fit rounded-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
          >
            <Logo size={22} />
          </Link>
          <p className="text-body text-neutral-600">
            Video courses in software engineering, with search built in. Ask in plain English and
            land on the second that answers it.
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-col gap-2">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="w-fit rounded-xs text-body text-neutral-600 transition-colors duration-150 hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>

      <p className="mt-12 border-t border-neutral-200 pt-6 text-small text-neutral-500">
        © {currentYear} TraceLearn
      </p>
    </footer>
  );
}
