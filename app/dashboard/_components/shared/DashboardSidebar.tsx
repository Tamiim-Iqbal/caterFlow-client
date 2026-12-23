"use client";

import { Fragment } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChefHat, ChevronLeft, ChevronRight, LogOut, ShieldCheck, Store, UserRound, X } from "lucide-react";
import UserAvatar from "./UserAvatar";
import { dashboardNavigation, type DashboardRole } from "./dashboard-config";

interface Props {
  role: DashboardRole;
  user: { name?: string | null; image?: string | null };
  collapsed: boolean;
  mobileOpen: boolean;
  onToggleCollapse: () => void;
  onCloseMobile: () => void;
  onSignOut: () => void;
  signingOut: boolean;
}

export default function DashboardSidebar({
  role, user, collapsed, mobileOpen, onToggleCollapse, onCloseMobile, onSignOut, signingOut,
}: Props) {
  const pathname = usePathname();
  const items = dashboardNavigation[role];
  const RoleIcon = { customer: UserRound, manager: Store, admin: ShieldCheck }[role];
  // the longest matching link is the active one
  const active = items
    .filter((i) => pathname === i.href || pathname.startsWith(`${i.href}/`))
    .sort((a, b) => b.href.length - a.href.length)[0]?.href;

  const content = (mini: boolean) => (
    <>
      <Link href="/" className={`flex h-[88px] shrink-0 items-center gap-3 ${mini ? "justify-center" : "px-6"}`}>
        <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
          <ChefHat size={24} />
        </span>
        {!mini && <span className="whitespace-nowrap text-xl font-extrabold">CaterFlow</span>}
      </Link>

      <div title={mini ? user.name ?? "Profile" : undefined}
        className={mini ? "mb-3 flex justify-center" : "mx-3 mb-3 flex items-center gap-3 rounded-2xl border border-border bg-background/70 p-3"}>
        <UserAvatar name={user.name} image={user.image} size={44} />
        {!mini && (
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-bold">{user.name}</p>
            <span className="mt-1.5 inline-flex items-center gap-1 rounded-md bg-primary-soft px-2 py-1 text-[9px] font-bold uppercase tracking-wider text-primary">
              <RoleIcon size={11} strokeWidth={2.5} />
              {role}
            </span>
          </div>
        )}
      </div>

      {!mini && (
        <p className="px-6 pb-3 pt-2 text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
          Workspace
        </p>
      )}

      <nav className="flex-1 space-y-1 overflow-y-auto px-3">
        {items.map(({ label, href, icon: Icon }) => (
          <Fragment key={href}>
            {label === "Profile" && <div className="!my-3 border-t border-border" />}
            <Link href={href} onClick={onCloseMobile} title={mini ? label : undefined}
            className={`group flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-semibold transition ${mini ? "justify-center" : ""} ${
              active === href
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-primary-soft hover:text-primary"
            }`}>
            <Icon size={19} className="shrink-0 transition-transform duration-200 group-hover:scale-110" />
            {!mini && label}
          </Link>
          </Fragment>
        ))}
      </nav>

      <div className="border-t border-border p-3">
        <button onClick={onSignOut} disabled={signingOut} title="Sign out"
          className="flex w-full cursor-pointer items-center justify-center gap-3 rounded-xl py-3 text-sm font-semibold text-red-500 hover:bg-red-500/10 disabled:opacity-50">
          <LogOut size={19} />
          {!mini && (signingOut ? "Signing out..." : "Sign out")}
        </button>
      </div>
    </>
  );

  return (
    <>
      <aside className={`fixed bottom-4 left-4 top-4 z-40 hidden flex-col rounded-3xl border border-border bg-[#f3f8f4] dark:bg-card transition-[width] duration-300 lg:flex ${collapsed ? "w-[84px]" : "w-[260px]"}`}>
        <div className="flex h-full flex-col overflow-hidden whitespace-nowrap rounded-3xl">
          {content(collapsed)}
        </div>
        <button onClick={onToggleCollapse} aria-label="Toggle sidebar"
          className="absolute -right-3 top-[60px] flex size-7 cursor-pointer items-center justify-center rounded-full border border-border bg-[#f3f8f4] dark:bg-card hover:text-primary">
          {collapsed ? <ChevronRight size={15} /> : <ChevronLeft size={15} />}
        </button>
      </aside>

      {mobileOpen && (
        <button aria-label="Close sidebar" onClick={onCloseMobile}
          className="fixed inset-0 z-50 bg-black/40 lg:hidden" />
      )}
      <aside className={`fixed inset-y-0 left-0 z-[60] flex w-[285px] flex-col border-r border-border bg-[#f3f8f4] dark:bg-card transition-all duration-300 lg:hidden ${mobileOpen ? "visible translate-x-0" : "invisible -translate-x-full"}`}>
        <button onClick={onCloseMobile} aria-label="Close sidebar"
          className="absolute right-4 top-7 cursor-pointer rounded-lg p-2">
          <X size={19} />
        </button>
        {content(false)}
      </aside>
    </>
  );
}