"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "motion/react";
import { useAuth } from "@/app/context/AuthContext";
import { signOut } from "@/lib/auth-client";
import NoUserState from "./_components/NoUserState";
import DashboardSidebar from "./_components/shared/DashboardSidebar";
import Header from "./_components/shared/Header";
import { toRole } from "./_components/shared/dashboard-config";

export default function DashboardLayoutClient({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isPending } = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  const role = toRole(user?.userRole);
  const section = pathname.split("/")[2];
  // Nobody may open another role's pages
  const wrongSection =
    !!user && ["customer", "manager", "admin"].includes(section) && section !== role;

  useEffect(() => {
    if (wrongSection) router.replace("/unauthorized");
  }, [wrongSection, router]);

  const handleSignOut = async () => {
    setSigningOut(true);
    try {
      await signOut();
      router.replace("/");
      router.refresh();
    } finally {
      setSigningOut(false);
    }
  };

  if (isPending || wrongSection)
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="size-9 animate-spin rounded-full border-[3px] border-primary/20 border-t-primary" />
      </div>
    );

  if (!user) return <NoUserState />;

  return (
    <div className="dashboard min-h-screen bg-background">
      <DashboardSidebar
        role={role}
        user={user}
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        onToggleCollapse={() => setCollapsed(!collapsed)}
        onCloseMobile={() => setMobileOpen(false)}
        onSignOut={handleSignOut}
        signingOut={signingOut}
      />
      <div className={`transition-[margin] duration-300 ${collapsed ? "lg:ml-[116px]" : "lg:ml-[292px]"}`}>
        <Header role={role} user={user} onOpenMobile={() => setMobileOpen(true)} />
        <main className="mx-auto w-full max-w-[1600px] px-4 pb-8 pt-6 sm:px-6 lg:px-8">
          <motion.div key={pathname} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
}