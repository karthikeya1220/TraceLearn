import Link from "next/link";
import { SignUp } from "@clerk/nextjs";
import { Logo } from "@/components/brand/logo";

export default function SignUpPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 bg-canvas px-6 py-12">
      <Link
        href="/"
        className="rounded-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
      >
        <Logo size={26} />
      </Link>
      <SignUp />
    </main>
  );
}
