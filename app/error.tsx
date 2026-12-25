"use client";

import Link from "next/link";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-3xl font-extrabold">Something went wrong</h1>
      <button onClick={reset} className="cursor-pointer rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground">Try again</button>
      <Link href="/" className="text-sm font-semibold text-primary">Return to homepage</Link>
    </main>
  );
}