"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { RotateCcw } from "lucide-react";
import PackageCard from "@/components/shared/PackageCard";
import { getAllCategories } from "@/lib/api/packages/allCategory";
import { getPackages } from "@/lib/api/packages/packages";
import type { CateringPackage } from "@/types/package";

const PRICES = [
  { value: "0-500", label: "Up to ৳500" },
  { value: "501-1000", label: "৳501 – ৳1,000" },
  { value: "1001-999999", label: "Above ৳1,000" },
];
const field =
  "h-11 w-full cursor-pointer appearance-none rounded-xl border border-border bg-[#f3f8f4] px-4 text-sm dark:bg-background outline-none transition hover:border-pine/50 focus:border-pine focus:outline-none focus:ring-2 focus:ring-pine/25 dark:hover:border-foreground/40 dark:focus:border-foreground/60 dark:focus:ring-foreground/20 focus-visible:outline-none";

export default function AllPackages() {
  const router = useRouter();
  const params = useSearchParams();
  const search = params.get("search") ?? "";
  const category = params.get("category") ?? "";
  const price = params.get("price") ?? "";
  const sort = params.get("sort") ?? "";
  const pageParam = params.get("page") ?? "1";
  // customer dashboard eo ei component use hoy
  const pathname = usePathname();

  const [packages, setPackages] = useState<CateringPackage[]>([]);
  const [total, setTotal] = useState(0);
  const [result, setResult] = useState({ total: 0, page: 1, pages: 1 });
  const [dbCategories, setDbCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Total package count for the hero
  useEffect(() => {
    getPackages("")
      .then((list) => setTotal(list.total))
      .catch(console.error);
  }, []);

  // All categories from the database
  useEffect(() => {
    getAllCategories()
      .then((list) => setDbCategories(list.map((c) => c.name)))
      .catch(console.error);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => {
      setError("");
      getPackages(String(new URLSearchParams({ search, category, price, sort, page: pageParam })), controller.signal)
        .then((list) => {
          setPackages(list.items);
          setResult(list);
        })
        .catch((e) => {
          if (!controller.signal.aborted) setError(e.message);
        })
        .finally(() => {
          if (!controller.signal.aborted) setLoading(false);
        });
    }, 350);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [search, category, price, sort, pageParam]);

  // URL holds the filters, so Back restores them
  const update = (key: string, value: string) => {
    const next = new URLSearchParams(window.location.search);
    if (value) next.set(key, value);
    else next.delete(key);
    if (key !== "page") next.delete("page");
    router.replace(`${pathname}?${next}`, { scroll: key === "page" });
  };

  const { page, pages } = result;
  const categories = [...new Set([...dbCategories, category])].filter(Boolean);

  return (
    <main className="pb-16">
      <section className="px-2 pt-1 sm:px-4">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-secondary px-4 pb-20 pt-14 text-center text-foreground dark:bg-pine dark:text-white">
          <div className="absolute left-1/2 top-full -z-10 size-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-saffron/30 blur-[130px] dark:bg-saffron/20" />
          <h1 className="text-4xl font-extrabold sm:text-5xl">Explore catering packages</h1>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground dark:text-white/70">
            Find menus that match your event, guest count and budget.
          </p>
          <div className="mt-7 inline-flex gap-5 rounded-2xl bg-[#2f7a5b] px-6 py-3 text-sm text-white shadow-md dark:border dark:border-white/15 dark:bg-white/10">
            <span><strong className="text-base text-orange-300 dark:text-primary">{total}</strong> Available packages</span>
            <span className="w-px bg-white/25" />
            <span><strong className="text-base text-orange-300 dark:text-primary">{dbCategories.length}</strong> Categories</span>
          </div>
        </div>
      </section>

      <div className="section-container">
        <div className="relative z-10 -mt-9 grid gap-3 rounded-3xl border border-[#cfe0d3] bg-[#e7f0e9] p-4 shadow-lg dark:border-border dark:bg-card md:grid-cols-[2fr_1fr_1fr_1fr_auto]">
          <input aria-label="Search" className={field} value={search}
            placeholder="Search by package or caterer"
            onChange={(e) => update("search", e.target.value)} />
          <select aria-label="Category" className={field} value={category}
            onChange={(e) => update("category", e.target.value)}>
            <option className="cursor-pointer" value="">All categories</option>
            {categories.map((c) => <option className="cursor-pointer" key={c}>{c}</option>)}
          </select>
          <select aria-label="Price per person" className={field} value={price}
            onChange={(e) => update("price", e.target.value)}>
            <option className="cursor-pointer" value="">Any price</option>
            {PRICES.map((p) => <option className="cursor-pointer" key={p.value} value={p.value}>{p.label}</option>)}
          </select>
          <select aria-label="Sort" className={field} value={sort} onChange={(e) => update("sort", e.target.value)}>
            <option value="">Newest</option>
            <option value="price_asc">Price: low to high</option>
            <option value="price_desc">Price: high to low</option>
          </select>
          <button className="flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-border px-5 text-sm font-semibold"
            onClick={() => router.replace(pathname, { scroll: false })}>
            <RotateCcw size={15} aria-hidden />
            Reset
          </button>
        </div>

        <p className="my-6 text-sm text-muted-foreground">
          {loading ? "Loading packages..." : error || `${result.total} packages found`}
          {!loading && !error && !result.total && ". Try clearing the filters."}
        </p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {packages.map((p) => (
            <PackageCard key={p._id} pkg={p} className="bg-[#f3f8f4] dark:bg-card" />
          ))}
        </div>

        {pages > 1 && (
          <nav className="mt-10 flex flex-wrap justify-center gap-2">
            {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
              <button key={n} onClick={() => update("page", String(n))}
                aria-current={n === page ? "page" : undefined}
                className={`size-10 cursor-pointer rounded-xl border border-border text-sm font-semibold ${n === page ? "bg-primary text-primary-foreground" : "bg-[#f3f8f4] dark:bg-card"}`}>
                {n}
              </button>
            ))}
          </nav>
        )}
      </div>
    </main>
  );
}