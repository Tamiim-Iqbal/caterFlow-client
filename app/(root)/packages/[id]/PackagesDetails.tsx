"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Store, UserRound } from "lucide-react";
import { useAuth } from "@/app/context/AuthContext";
import { getPackage } from "@/lib/api/packages/packages";
import type { CateringPackage, FoodCategory } from "@/types/package";
import BookPackageDialog from "./BookPackageDialog";

const COURSES: { title: string; types: FoodCategory[] }[] = [
  { title: "Appetizer", types: ["appetizer"] },
  { title: "Main course", types: ["main_course"] },
  { title: "Side dish", types: ["side_dish"] },
  { title: "Dessert & beverage", types: ["dessert", "beverage"] },
];

const button = "mt-5 block h-11 w-full cursor-pointer rounded-full bg-primary text-center text-sm font-semibold leading-11 text-primary-foreground transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60";

function BackLink() {
  return (
    <Link href="/packages"
      className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-primary">
      <ArrowLeft size={16} aria-hidden />
      Back to packages
    </Link>
  );
}

export default function PackagesDetails({ id }: { id: string }) {
  const { user, isPending } = useAuth();
  const [pkg, setPkg] = useState<CateringPackage | null>(null);
  const [error, setError] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    getPackage(id).then(setPkg).catch((e) => setError(e.message));
  }, [id]);

  // Start at the top once the package has loaded
  useEffect(() => {
    if (pkg) window.scrollTo({ top: 0, behavior: "instant" });
  }, [pkg]);

  if (!pkg)
    return (
      <main className="section-container min-h-[60vh] py-12">
        <p className="mb-4">{error || "Loading package..."}</p>
        <BackLink />
      </main>
    );

  return (
    <main className="section-container py-8">
      <div className="mx-auto max-w-5xl">
        <BackLink />

        <div className="mt-5 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <section className="min-w-0">
            <div className="relative h-52 overflow-hidden rounded-3xl sm:h-72">
              <Image src={pkg.image} alt={pkg.name} fill priority className="object-cover"
                sizes="(min-width:1024px) 680px, 100vw" />
            </div>

            <p className="mt-5 text-xs font-semibold text-primary">{pkg.category}</p>
            <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">{pkg.name}</h1>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{pkg.description}</p>

            <h2 className="mt-7 text-xl font-bold">Menu</h2>
            <div className="mt-3 gap-3 sm:columns-2">
              {COURSES.map(({ title, types }) => {
                const items = types.flatMap((type) =>
                  pkg.menuItems.filter((m) => m.foodCategory === type)
                );
                if (!items.length) return null;

                return (
                  <div key={title} className="mb-3 break-inside-avoid rounded-2xl border border-border bg-[#f3f8f4] p-4 dark:bg-card">
                    <h3 className="inline-block rounded-full bg-primary-soft px-3 py-1 text-xs font-bold">
                      {title}
                    </h3>
                    <ul className="mt-2 divide-y divide-border">
                      {items.map((m) => (
                        <li key={m.name} className="py-2 last:pb-0">
                          <p className="text-sm font-bold">{m.name}</p>
                          <p className="text-xs leading-5 text-muted-foreground">{m.description}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>

            {pkg.additionalInfo && (
              <>
                <h2 className="mt-7 text-xl font-bold">Good to know</h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{pkg.additionalInfo}</p>
              </>
            )}
          </section>

          <aside className="rounded-3xl border border-[#cfe0d3] bg-[#e7f0e9] p-5 dark:border-border dark:bg-card lg:sticky lg:top-24">
            <p className="text-3xl font-extrabold">
              ৳{pkg.pricePerPerson.toLocaleString("en-US")}
              <span className="ml-1 text-sm font-medium">per person</span>
            </p>
            <p className="mt-2 text-sm">Minimum {pkg.minGuests} guests</p>
            <p className="text-sm">{pkg.orderCount} orders so far</p>

            <div className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
              <p className="flex items-center gap-2 font-semibold">
                <Store size={16} className="shrink-0 text-primary" aria-label="Business" />
                {pkg.businessName}
              </p>
              <p className="flex items-center gap-2">
                <UserRound size={16} className="shrink-0 text-primary" aria-label="Manager" />
                {pkg.managerName}
              </p>
            </div>

            {!isPending && !user ? (
              <Link href="/signin" className={button}>Sign in to book</Link>
            ) : (
              <button type="button" className={button} onClick={() => setOpen(true)}
                disabled={isPending || user?.userRole !== "customer"}>
                Book package
              </button>
            )}
            {user && user.userRole !== "customer" && (
              <p className="mt-2 text-center text-xs">Only customers can book packages.</p>
            )}
          </aside>
        </div>
      </div>

      {open && user && (
        <BookPackageDialog pkg={pkg} name={user.name} email={user.email} onClose={() => setOpen(false)} />
      )}
    </main>
  );
}