"use client";

import Link from "next/link";
import { ArrowRight, LockKeyhole } from "lucide-react";

export default function NoUserState() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-md rounded-3xl border border-border bg-[#f3f8f4] dark:bg-card px-6 py-10 text-center">
        <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-primary-soft text-primary">
          <LockKeyhole size={28} />
        </div>
        <h1 className="mt-5 text-2xl font-extrabold">Please sign in to access your dashboard</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Manage your catering packages and bookings from one place.
        </p>
        <Link href="/signin"
          className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-primary-hover">
          Sign in to continue <ArrowRight size={17} />
        </Link>
        <p className="mt-5 text-xs text-muted-foreground">
          New to CaterFlow?{" "}
          <Link href="/signup" className="font-semibold text-primary">Create an account</Link>
        </p>
      </div>
    </div>
  );
}