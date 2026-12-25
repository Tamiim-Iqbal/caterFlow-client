import Link from "next/link";

export default function Unauthorized() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-4xl font-extrabold">Access denied</h1>
      <p className="text-muted-foreground">Your account does not have permission to open that page.</p>
      <Link href="/" className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground">Return to homepage</Link>
    </main>
  );
}