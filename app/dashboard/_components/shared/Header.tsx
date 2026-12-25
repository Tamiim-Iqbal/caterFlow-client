"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { Menu, Moon, Sun } from "lucide-react";
import NotificationBell from "./NotificationBell";
import UserAvatar from "./UserAvatar";
import type { DashboardRole } from "./dashboard-config";

const titles: Record<DashboardRole, string> = {
  customer: "Customer dashboard",
  manager: "Manager dashboard",
  admin: "Admin dashboard",
};

interface Props {
  role: DashboardRole;
  user: { name?: string | null; image?: string | null };
  onOpenMobile: () => void;
}

export default function Header({ role, user, onOpenMobile }: Props) {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <header className="sticky top-0 z-30 bg-background px-4 pt-4 sm:px-6 lg:px-8">
      <div className="flex h-[76px] items-center justify-between rounded-2xl border border-border bg-[#f3f8f4] dark:bg-card px-4">
        <div className="flex min-w-0 items-center gap-3">
          <button onClick={onOpenMobile} aria-label="Open menu" className="cursor-pointer p-2 lg:hidden">
            <Menu size={21} />
          </button>
          <h1 className="truncate text-lg font-extrabold sm:text-xl">{titles[role]}</h1>
        </div>
        <div className="flex items-center gap-3">
          <button aria-label="Toggle theme"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            className="flex size-10 cursor-pointer items-center justify-center rounded-xl hover:bg-primary-soft hover:text-primary">
            <Sun size={19} className="hidden dark:block" />
            <Moon size={19} className="dark:hidden" />
          </button>
          <NotificationBell />
          <div className="hidden h-9 w-px bg-border sm:block" />

          <Link href="/dashboard/profile" title="Profile"
            className="group flex items-center gap-2.5 rounded-xl p-1.5 transition-colors hover:bg-muted sm:gap-3 sm:pl-2">
            <UserAvatar name={user.name} image={user.image} size={40} />
            <span className="hidden max-w-[150px] truncate text-xs font-bold transition-colors group-hover:text-primary sm:block">
              {user.name}
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}