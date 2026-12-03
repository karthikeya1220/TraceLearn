import type { Metadata } from "next";
import type { ReactNode } from "react";
import {
  Accessibility,
  BarChart3,
  Bell,
  Bookmark,
  ChevronRight,
  CirclePlay,
  Clock,
  Eye,
  ExternalLink,
  FileText,
  LayoutGrid,
  Search,
  Target,
  User,
} from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProgressBar } from "@/components/ui/progress-bar";
import { SearchInput } from "@/components/ui/search-input";
import { Select } from "@/components/ui/select";
import { StatusIndicator } from "@/components/ui/status-indicator";
import { CourseCard } from "@/components/cards/course-card";
import { LessonCard } from "@/components/cards/lesson-card";
import { LessonVideoCard } from "@/components/cards/lesson-video-card";
import { ResourceCard } from "@/components/cards/resource-card";
import { Breadcrumbs } from "@/components/nav/breadcrumbs";
import { Navbar } from "@/components/nav/navbar";
import { Pagination } from "@/components/nav/pagination";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Design system · TraceLearn",
  description:
    "Paper and ink: one vermilion accent, Instrument Serif for display, Instrument Sans for the interface, hairlines instead of shadows.",
};

/* ---------------------------------------------------------------- layout */

function Panel({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <section className={cn("rounded-lg border border-neutral-200 bg-surface p-6", className)}>
      {children}
    </section>
  );
}

function PanelTitle({ number, title }: { number: string; title: string }) {
  return (
    <h2 className="mb-6 flex items-baseline gap-3">
      <span className="text-small tabular-nums text-neutral-500">{number}</span>
      <span className="text-heading-3 text-neutral-900">{title}</span>
    </h2>
  );
}

function GroupLabel({ children }: { children: ReactNode }) {
  return <p className="mb-3 text-[14px] leading-5 font-medium text-neutral-900">{children}</p>;
}

function Caption({ children }: { children: ReactNode }) {
  return <p className="mb-3 text-small text-neutral-500">{children}</p>;
}

/* ------------------------------------------------------------------ data */

const accentColors = [
  { name: "Vermilion 700", hex: "#93331A", className: "bg-primary-700" },
  { name: "Vermilion 600", hex: "#A83B1A", className: "bg-primary-600" },
  { name: "Vermilion 500", hex: "#BF4526", className: "bg-primary-500" },
  { name: "Vermilion 400", hex: "#D06A47", className: "bg-primary-400" },
  { name: "Vermilion 200", hex: "#F0C4B4", className: "bg-primary-200" },
  { name: "Vermilion 100", hex: "#FBEDE7", className: "bg-primary-100" },
];

const neutralColors = [
  { name: "Ink", hex: "#141210", className: "bg-neutral-900" },
  { name: "Secondary", hex: "#57504A", className: "bg-neutral-600" },
  { name: "Muted", hex: "#6B625B", className: "bg-neutral-500" },
  { name: "Rule", hex: "#E4DCD5", className: "bg-neutral-200 border border-neutral-300" },
  { name: "Raised", hex: "#F3EEE9", className: "bg-neutral-100" },
  { name: "Paper", hex: "#FBF8F6", className: "bg-canvas border border-neutral-200" },
  { name: "Surface", hex: "#FEFCFA", className: "bg-surface border border-neutral-200" },
];

const statusColors = [
  { name: "Success", hex: "#2F6B4F", className: "bg-success", use: "Completed" },
  { name: "Warning", hex: "#A9651F", className: "bg-warning", use: "In progress" },
];

const typeScale = [
  { style: "Display 0", font: "Instrument Serif", size: "64 / 66", weight: "400", use: "Hero" },
  { style: "Display 1", font: "Instrument Serif", size: "52 / 56", weight: "400", use: "Page titles" },
  { style: "Display 2", font: "Instrument Serif", size: "42 / 46", weight: "400", use: "Section titles" },
  { style: "Heading 1", font: "Instrument Serif", size: "34 / 40", weight: "400", use: "Headings" },
  { style: "Heading 3", font: "Instrument Sans", size: "20 / 28", weight: "500", use: "Card titles" },
  { style: "Body Large", font: "Instrument Sans", size: "17 / 27", weight: "400", use: "Lead copy" },
  { style: "Body", font: "Instrument Sans", size: "14 / 21", weight: "400", use: "Supporting text" },
  { style: "Small", font: "Instrument Sans", size: "12 / 16", weight: "400", use: "Meta, captions" },
];

const spacingScale = [4, 8, 12, 16, 24, 32, 40, 48, 64];

const icons = [Bell, Search, CirclePlay, FileText, Bookmark, BarChart3, Clock, User, ChevronRight];

const principles = [
  { Icon: Eye, title: "One bright thing", copy: "The accent marks the action and the exact second, nowhere else." },
  { Icon: LayoutGrid, title: "Rules, not boxes", copy: "Hairlines separate; shadows only lift what truly floats." },
  { Icon: Target, title: "Serif for the voice", copy: "Display serif at headline sizes; the interface stays sans." },
  { Icon: Accessibility, title: "Readable by default", copy: "Text roles hold 4.5:1, focus is always visible." },
];

const buttonRows = [
  { state: "Default", hovered: false, disabled: false },
  { state: "Hover", hovered: true, disabled: false },
  { state: "Disabled", hovered: false, disabled: true },
];

/* ------------------------------------------------------------------ page */

export default function DesignSystemPage() {
  return (
    <main className="mx-auto w-full max-w-[1240px] px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Intro */}
        <Panel className="lg:col-span-4">
          <Logo size={28} />
          <h1 className="mt-8 text-display-1 text-neutral-900">Design system</h1>
          <p className="mt-4 max-w-sm text-body-lg text-neutral-600">
            Paper and ink. One vermilion accent, Instrument Serif for display, Instrument Sans for the
            interface, and hairlines doing the work that shadows used to.
          </p>
          <p className="mt-8 text-small text-neutral-500">Version 3 · Paper and ink</p>
        </Panel>

        {/* 01 Colors */}
        <Panel className="lg:col-span-8">
          <PanelTitle number="01" title="Color" />
          <GroupLabel>Vermilion — the one accent</GroupLabel>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {accentColors.map((color) => (
              <li key={color.name}>
                <div className={cn("h-16 rounded-sm", color.className)} />
                <p className="mt-2 text-body text-neutral-900">{color.name}</p>
                <p className="text-small tabular-nums text-neutral-500">{color.hex}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <GroupLabel>Warm neutrals — paper and graphite</GroupLabel>
            <ul className="grid grid-cols-3 gap-4 sm:grid-cols-4 lg:grid-cols-7">
              {neutralColors.map((color) => (
                <li key={color.name}>
                  <div className={cn("h-16 rounded-sm", color.className)} />
                  <p className="mt-2 text-body text-neutral-900">{color.name}</p>
                  <p className="text-small tabular-nums text-neutral-500">{color.hex}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-8">
            <GroupLabel>Status — meaning only</GroupLabel>
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {statusColors.map((color) => (
                <li key={color.name}>
                  <div className={cn("h-16 rounded-sm", color.className)} />
                  <p className="mt-2 text-body text-neutral-900">
                    {color.name} <span className="text-neutral-500">· {color.use}</span>
                  </p>
                  <p className="text-small tabular-nums text-neutral-500">{color.hex}</p>
                </li>
              ))}
            </ul>
          </div>
        </Panel>

        {/* 02 Typography */}
        <Panel className="lg:col-span-5">
          <PanelTitle number="02" title="Typography" />
          <div className="flex items-center gap-8">
            <span className="font-display text-[64px] leading-none text-neutral-900">Ag</span>
            <div>
              <p className="text-[16px] leading-6 font-medium text-neutral-900">Instrument Serif</p>
              <p className="mt-1 text-body text-neutral-600">Display and section titles only</p>
            </div>
          </div>
          <div className="mt-8 flex items-center gap-8 border-t border-neutral-200 pt-8">
            <span className="font-sans text-[48px] leading-none font-medium text-neutral-900">Ag</span>
            <div>
              <p className="text-[16px] leading-6 font-medium text-neutral-900">Instrument Sans</p>
              <p className="mt-1 text-body text-neutral-600">
                Interface, body, labels and figures · weights 400–600
              </p>
            </div>
          </div>
        </Panel>

        {/* 03 Type scale */}
        <Panel className="lg:col-span-7">
          <PanelTitle number="03" title="Type scale" />
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] border-collapse text-left">
              <thead>
                <tr className="border-b border-neutral-300">
                  {["Style", "Font", "Size / line", "Weight", "Use"].map((heading) => (
                    <th key={heading} className="pb-3 text-small font-normal text-neutral-500">
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {typeScale.map((row) => (
                  <tr key={row.style} className="border-b border-neutral-200 last:border-b-0">
                    <td className="py-2 text-body font-medium text-neutral-900">{row.style}</td>
                    <td className="py-2 text-body text-neutral-500">{row.font}</td>
                    <td className="py-2 text-body tabular-nums text-neutral-500">{row.size}</td>
                    <td className="py-2 text-body tabular-nums text-neutral-500">{row.weight}</td>
                    <td className="py-2 text-body text-neutral-500">{row.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>

        {/* 04 Spacing */}
        <Panel className="lg:col-span-7">
          <PanelTitle number="04" title="Spacing" />
          <GroupLabel>Base unit: 4px</GroupLabel>
          <ul className="mt-6 flex items-end gap-6 overflow-x-auto pb-1">
            {spacingScale.map((step) => (
              <li key={step} className="flex shrink-0 flex-col items-center gap-3">
                <span className="block rounded-xs bg-primary-500" style={{ width: step, height: step }} />
                <span className="text-body tabular-nums text-neutral-900">{step}</span>
              </li>
            ))}
          </ul>
        </Panel>

        {/* 05 Radius and depth */}
        <Panel className="lg:col-span-5">
          <PanelTitle number="05" title="Radius and depth" />
          <GroupLabel>Radius — nested, never a pill</GroupLabel>
          <div className="flex items-center gap-5">
            <span className="block size-16 rounded-lg border border-neutral-200 bg-surface" />
            <div>
              <p className="text-[16px] leading-6 font-medium text-neutral-900">2 / 4 / 6 / 10 / 14</p>
              <p className="mt-1 text-body text-neutral-600">
                Control 6, card 10, panel 14. Inner radius equals outer minus padding.
              </p>
            </div>
          </div>
          <div className="mt-8 border-t border-neutral-200 pt-8">
            <GroupLabel>Depth — two steps</GroupLabel>
            <ul className="grid grid-cols-2 gap-4">
              <li className="rounded-md border border-neutral-200 bg-surface p-4 shadow-xs">
                <p className="text-body text-neutral-900">Small</p>
                <p className="mt-1 text-small text-neutral-500">0 1px 2px · 4%</p>
              </li>
              <li className="rounded-md border border-neutral-200 bg-surface p-4 shadow-md">
                <p className="text-body text-neutral-900">Floating</p>
                <p className="mt-1 text-small text-neutral-500">0 8px 24px · 6%</p>
              </li>
            </ul>
          </div>
        </Panel>

        {/* 06 Icons */}
        <Panel className="lg:col-span-3">
          <PanelTitle number="06" title="Icons" />
          <Caption>lucide · 16px meta · 1.5 stroke</Caption>
          <ul className="flex flex-wrap items-center gap-x-4 gap-y-3">
            {icons.map((Icon, index) => (
              <li key={index}>
                <Icon className="size-4 text-neutral-600" strokeWidth={1.5} aria-hidden />
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <GroupLabel>Rules</GroupLabel>
            <ul className="list-disc space-y-1 pl-5 text-body text-neutral-600 marker:text-neutral-400">
              <li>No emoji, no sparkles</li>
              <li>Muted or secondary color</li>
              <li>One box width per column</li>
            </ul>
          </div>
        </Panel>

        {/* 07 Buttons */}
        <Panel className="lg:col-span-9">
          <PanelTitle number="07" title="Buttons" />
          <div className="overflow-x-auto">
            <div className="min-w-[660px]">
              <div className="grid grid-cols-[72px_repeat(4,auto)] items-center gap-3">
                <span />
                {["Primary", "Secondary", "Tertiary", "Text"].map((label) => (
                  <span key={label} className="text-small text-neutral-500">
                    {label}
                  </span>
                ))}
              </div>
              {buttonRows.map((row) => (
                <div
                  key={row.state}
                  className="mt-4 grid grid-cols-[72px_repeat(4,auto)] items-center gap-3"
                >
                  <span className="text-small text-neutral-600">{row.state}</span>
                  <Button variant="primary" size="md" hovered={row.hovered} disabled={row.disabled}>
                    Get started
                  </Button>
                  <Button variant="secondary" size="md" hovered={row.hovered} disabled={row.disabled}>
                    Explore courses
                  </Button>
                  <Button
                    variant="tertiary"
                    size="md"
                    hovered={row.hovered}
                    disabled={row.disabled}
                    icon={<ExternalLink className="size-4" strokeWidth={1.5} aria-hidden />}
                  >
                    View lesson
                  </Button>
                  <Button
                    variant="text"
                    size="md"
                    hovered={row.hovered}
                    disabled={row.disabled}
                    icon={<CirclePlay className="size-4" strokeWidth={1.5} aria-hidden />}
                  >
                    Watch video
                  </Button>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-8">
            <GroupLabel>Specs</GroupLabel>
            <ul className="list-disc space-y-1 pl-5 text-body text-neutral-600 marker:text-neutral-400">
              <li>Height 36 / 44 / 48</li>
              <li>Radius 6, padding 12–20</li>
              <li>Instrument Sans 500</li>
              <li>Press scales to 0.98</li>
            </ul>
          </div>
        </Panel>

        {/* 08 Inputs */}
        <Panel className="lg:col-span-4">
          <PanelTitle number="08" title="Inputs" />
          <Caption>Search</Caption>
          <SearchInput id="design-system-search" />
          <div className="mt-6">
            <Caption>Select</Caption>
            <Select
              id="design-system-sort"
              label="Sort results"
              defaultValue="relevance"
              options={[
                { value: "relevance", label: "Most relevant" },
                { value: "newest", label: "Newest" },
                { value: "duration", label: "Shortest first" },
              ]}
            />
          </div>
          <div className="mt-8">
            <GroupLabel>Specs</GroupLabel>
            <ul className="list-disc space-y-1 pl-5 text-body text-neutral-600 marker:text-neutral-400">
              <li>Height 44</li>
              <li>Hairline default, ink focus</li>
              <li>⌘ K as a keycap</li>
            </ul>
          </div>
        </Panel>

        {/* 09 Badges */}
        <Panel className="lg:col-span-4 self-start">
          <PanelTitle number="09" title="Labels" />
          <div className="flex flex-wrap items-start gap-8">
            <div>
              <Caption>Video</Caption>
              <Badge variant="video">Video</Badge>
            </div>
            <div>
              <Caption>Lesson</Caption>
              <Badge variant="lesson">Lesson</Badge>
            </div>
            <div>
              <Caption>Popular</Caption>
              <Badge variant="popular">Popular</Badge>
            </div>
          </div>
          <p className="mt-5 text-body text-neutral-600">
            Sentence case in a hairline box. Never a pill, never uppercase.
          </p>
        </Panel>

        {/* 10 Status */}
        <Panel className="lg:col-span-4 self-start">
          <PanelTitle number="10" title="Status" />
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <StatusIndicator status="in-progress" />
            <StatusIndicator status="completed" />
            <StatusIndicator status="now-playing" />
            <StatusIndicator status="locked" />
          </div>
        </Panel>

        {/* 11 Progress */}
        <Panel className="lg:col-span-4 self-start">
          <PanelTitle number="11" title="Progress" />
          <ProgressBar value={35} />
          <p className="mt-4 text-body text-neutral-500">
            The fill ends in the timestamp tick — the signature mark.
          </p>
        </Panel>

        {/* 12 Cards */}
        <Panel className="lg:col-span-8">
          <PanelTitle number="12" title="Cards" />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <Caption>Course</Caption>
              <CourseCard
                title="Next.js for Production"
                description="Build scalable web applications with Next.js."
                level="Intermediate"
                duration="18h 24m"
                modules="12 modules"
                logo={
                  <span className="flex size-full items-center justify-center bg-neutral-900 text-[20px] font-medium text-white">
                    N
                  </span>
                }
              />
            </div>
            <div>
              <Caption>Video result</Caption>
              <LessonVideoCard
                title="Data fetching in Server Components"
                description="Fetch data on the server with async/await and Next.js best practices."
                lessonLabel="Lesson 5.1"
                timestamp="12:45"
                href="#"
              />
            </div>
            <div>
              <Caption>Lesson result</Caption>
              <LessonCard
                title="Data fetching and caching"
                description="Compare fetching methods and how caching and revalidation behave."
                moduleLabel="Module 5"
                href="#"
              />
            </div>
            <div>
              <Caption>Resource</Caption>
              <ResourceCard
                title="Caching and revalidation guide"
                description="A deeper look at caching strategies."
                type="PDF"
                size="1.2 MB"
                href="#"
              />
            </div>
          </div>
        </Panel>

        {/* 13 Navigation */}
        <Panel className="lg:col-span-12">
          <PanelTitle number="13" title="Navigation" />
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[auto_1fr_auto]">
            <Navbar activeHref="/courses" />
            <div>
              <Caption>Breadcrumbs</Caption>
              <Breadcrumbs
                items={[
                  { label: "All courses", href: "#" },
                  { label: "Next.js for Production", href: "#" },
                  { label: "Data fetching and caching" },
                ]}
              />
            </div>
            <div>
              <Caption>Pagination</Caption>
              <Pagination currentPage={1} totalPages={8} buildHref={(page) => `?page=${page}`} />
            </div>
          </div>
        </Panel>

        {/* 14 Principles */}
        <Panel className="lg:col-span-12">
          <PanelTitle number="14" title="Principles" />
          <ul className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-4">
            {principles.map(({ Icon, title, copy }) => (
              <li key={title} className="flex items-start gap-4">
                <Icon className="mt-0.5 size-5 shrink-0 text-primary-500" strokeWidth={1.5} aria-hidden />
                <div>
                  <p className="text-[16px] leading-6 font-medium text-neutral-900">{title}</p>
                  <p className="mt-1 text-body text-neutral-600">{copy}</p>
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </main>
  );
}
