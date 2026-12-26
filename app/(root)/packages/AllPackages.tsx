"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { RotateCcw } from "lucide-react";
import Image from "next/image";
import PackageCard from "@/components/shared/PackageCard";
import { getAllCategories } from "@/lib/api/packages/allCategory";
import { getPackages, type PackageList } from "@/lib/api/packages/packages";

const PRICES = [
  { value: "0-500", label: "Up to ৳500" },
  { value: "501-1000", label: "৳501 – ৳1,000" },
  { value: "1001-999999", label: "Above ৳1,000" },
];
const field =
  "h-11 w-full cursor-pointer appearance-none rounded-xl border border-border bg-[#f3f8f4] px-4 text-sm dark:bg-background outline-none transition hover:border-pine/50 focus:border-pine focus:outline-none focus:ring-2 focus:ring-pine/25 dark:hover:border-foreground/40 dark:focus:border-foreground/60 dark:focus:ring-foreground/20 focus-visible:outline-none";

// 1 minute cache: page e bar bar ashle abar fetch hoy na
const cache = new Map<string, { at: number; promise: Promise<unknown>; data?: unknown }>();
const peek = <T,>(key: string) => cache.get(key)?.data as T | undefined;

function cached<T>(key: string, load: () => Promise<T>): Promise<T> {
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < 60_000) return hit.promise as Promise<T>;
  const entry: { at: number; promise: Promise<unknown>; data?: unknown } = { at: Date.now(), promise: load() };
  cache.set(key, entry);
  entry.promise.then((data) => (entry.data = data), () => cache.delete(key));
  return entry.promise as Promise<T>;
}

const loadList = (query: string) => cached(`list:${query}`, () => getPackages(query));

// load na howa porjonto barte thake, data ashle asol number e gie thame
function Count({ value }: { value?: number }) {
  const [n, setN] = useState(value ?? 0);

  useEffect(() => {
    if (value === n) return;
    const timer = setTimeout(
      () => setN((c) => (value === undefined ? c + 1 : c + Math.sign(value - c))),
      value === undefined ? 90 : 40,
    );
    return () => clearTimeout(timer);
  }, [n, value]);

  return <span className="tabular-nums">{n}</span>;
}

export default function AllPackages() {
  const router = useRouter();
  const params = useSearchParams();
  const search = params.get("search") ?? "";
  const category = params.get("category") ?? "";
  const price = params.get("price") ?? "";
  const sort = params.get("sort") ?? "";
  const business = params.get("business") ?? "";
  const pageParam = params.get("page") ?? "";
  // customer dashboard eo ei component use hoy
  const pathname = usePathname();
  const query = String(new URLSearchParams(
    Object.entries({ search, category, business, price, sort, page: pageParam }).filter(([, v]) => v),
  ));

  const [meta, setMeta] = useState(() => peek<PackageList>("list:"));
  const [dbCategories, setDbCategories] = useState<string[]>(() => peek<string[]>("categories") ?? []);
  const [state, setState] = useState<{ query?: string; data?: PackageList; error?: string }>({});

  useEffect(() => {
    loadList("").then(setMeta).catch(console.error);
    cached("categories", () => getAllCategories().then((list) => list.map((c) => c.name)))
      .then(setDbCategories)
      .catch(console.error);
  }, []);

  useEffect(() => {
    let active = true;
    const timer = setTimeout(() => {
      loadList(query)
        .then((data) => active && setState({ query, data }))
        .catch((e: Error) => active && setState({ query, error: e.message }));
    }, peek(`list:${query}`) ? 0 : 300);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [query]);

  const current = state.query === query ? state : { data: peek<PackageList>(`list:${query}`), error: undefined };
  const result = current.data;
  const error = current.error ?? "";
  const loading = !result && !error;
  const businesses = meta?.businesses ?? [];

  // URL holds the filters, so Back restores them
  const update = (key: string, value: string) => {
    const next = new URLSearchParams(window.location.search);
    if (value) next.set(key, value);
    else next.delete(key);
    if (key !== "page") next.delete("page");
    router.replace(`${pathname}?${next}`, { scroll: key === "page" });
  };

  const page = result?.page ?? 1;
  const pages = result?.pages ?? 1;
  const categories = [...new Set([...dbCategories, category])].filter(Boolean);

  return (
    <main className="pb-16">
      <section className="px-2 pt-1 sm:px-4">
        <div className="relative isolate overflow-hidden rounded-[2rem] px-6 pb-16 pt-9 text-center text-white sm:px-12">
          <Image src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1600&q=80"
            alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
          <div className="absolute inset-0 -z-10 bg-pine-deep/70" />
          <motion.div initial={{ y: 16 }} animate={{ y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-sm font-bold text-saffron">Catering services</p>
            <h1 className="mx-auto mt-1 max-w-2xl text-3xl font-extrabold sm:text-5xl">Find the right menu for your day</h1>
            <p className="mx-auto mt-2 max-w-lg text-sm text-white/80">Match your event, guest count, budget and favourite caterer.</p>
            <dl className="mt-5 inline-flex divide-x divide-white/20 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md">
              {([[meta?.total, "Packages"], [dbCategories.length || undefined, "Categories"], [meta?.businesses.length, "Caterers"]] as const).map(([n, name], i) => (
                <motion.div key={name} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.1 }}
                  className="flex min-w-24 flex-col-reverse items-center px-4 py-2 sm:min-w-28">
                  <dt className="text-[11px] text-white/70">{name}</dt>
                  <dd className="text-2xl font-extrabold leading-tight">
                    <Count value={n} />
                  </dd>
                </motion.div>
              ))}
            </dl>
          </motion.div>
        </div>
      </section>

      <div className="section-container">
        <div className="relative z-10 -mt-9 grid gap-3 rounded-3xl border border-[#cfe0d3] bg-[#e7f0e9] p-4 shadow-lg dark:border-border dark:bg-card md:grid-cols-3 xl:grid-cols-[1.6fr_1.4fr_1.45fr_0.95fr_0.95fr_auto]">
          <input aria-label="Search" className={field} value={search}
            placeholder="Search by package or caterer"
            onChange={(e) => update("search", e.target.value)} />
          <select aria-label="Category" className={field} value={category}
            onChange={(e) => update("category", e.target.value)}>
            <option className="cursor-pointer" value="">All categories</option>
            {categories.map((c) => <option className="cursor-pointer" key={c}>{c}</option>)}
          </select>
          <select aria-label="Business name" className={field} value={business}
            onChange={(e) => update("business", e.target.value)}>
            <option value="">All businesses</option>
            {businesses.map((b) => <option key={b}>{b}</option>)}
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
          <button className="flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-border bg-[#f3f8f4] px-5 text-sm font-semibold transition hover:bg-transparent dark:bg-background dark:hover:bg-transparent"
            onClick={() => router.replace(pathname, { scroll: false })}>
            <RotateCcw size={15} aria-hidden />
            Reset
          </button>
        </div>

        <p className="my-6 text-sm text-muted-foreground">
          {loading ? "Loading packages..." : error || `${result?.total} packages found`}
          {result?.total === 0 && ". Try clearing the filters."}
        </p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {loading && [0, 1, 2, 3, 4, 5].map((i) => <div key={i} className="skeleton h-96 rounded-3xl" />)}
          {result?.items.map((p, i) => (
            <motion.div key={p._id} className="h-full" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.45, delay: (i % 3) * 0.12 }}>
              <PackageCard pkg={p} className="h-full bg-[#f3f8f4] dark:bg-card" />
            </motion.div>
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