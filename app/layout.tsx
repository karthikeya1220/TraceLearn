import { ClerkProvider } from "@clerk/nextjs";
import type { Metadata } from "next";
import { Instrument_Sans, Instrument_Serif } from "next/font/google";
import { PostHogUserIdentifier } from "@/components/posthog/posthog-user-identifier";
import { ProgressProvider } from "@/components/progress/progress-provider";
import "./globals.css";

/**
 * Two families, chosen for the product's world (a printed course reader):
 * Instrument Serif for display only, Instrument Sans for the interface and body.
 * Both are self-hosted at build time by next/font.
 */
const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "TraceLearn",
  description:
    "TraceLearn is a learning platform with search built in. Ask a question in plain English and land on the exact lesson — and the exact second — that answers it.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${instrumentSans.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ClerkProvider>
          <PostHogUserIdentifier />
          <ProgressProvider>{children}</ProgressProvider>
        </ClerkProvider>
      </body>
    </html>
  );
}
