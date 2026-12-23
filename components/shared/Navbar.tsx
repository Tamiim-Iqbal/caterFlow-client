"use client";

import { Suspense, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";
import { useTheme } from "next-themes";

import {
    UtensilsCrossed,
    Menu,
    X,
    Moon,
    Sun,
    ChevronRight,
    ChevronDown,
    LayoutDashboard,
    UserRound,
    LogOut,
} from "lucide-react";

import { signOut } from "@/lib/auth-client";
import { useAuth } from "@/app/context/AuthContext";
import toast from "react-hot-toast";

const navItems = [
    { label: "Home", href: "/" },
    { label: "Catering Packages", href: "/packages" },
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/#footer" },
];

const roleLabel: Record<string, string> = {
    customer: "Customer",
    manager: "Catering Manager",
    admin: "Admin",
};

// Scroll behavior
const TOP_OFFSET = 10; // at/below this scrollY the navbar is in its normal full-width state
const HIDE_AFTER = 80; // scrollY after which scrolling down hides the navbar
const SCROLL_DELTA = 4; // ignore tiny scroll movements

// Main Navbar Content
function NavbarContent() {
    const router = useRouter();
    const pathname = usePathname();

    const { user, isPending, isAuthenticated } = useAuth();

    const { resolvedTheme, setTheme } = useTheme();

    // States
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [isSigningOut, setIsSigningOut] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false); // true = compact floating pill
    const [isHidden, setIsHidden] = useState(false); // true = hidden while scrolling down

    // Refs
    const profileRef = useRef<HTMLDivElement>(null);
    const lastScrollY = useRef(0);

    // Hydration Safe
    const mounted = useSyncExternalStore(
        () => () => { },
        () => true,
        () => false
    );

    const isDark = mounted && resolvedTheme === "dark";

    // User Initials
    const userInitials = (user?.name || "User")
        .split(" ")
        .map((word: string) => word[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();

    // Role
    const role: string = user?.userRole || "customer";
    const roleText = roleLabel[role] ?? role;
    const profileHref = role === "admin" ? "/dashboard/admin" : `/dashboard/${role}/profile`;

    // Active Route
    const isActiveRoute = (href: string) =>
        href === "/"
            ? pathname === "/"
            : pathname === href || pathname.startsWith(`${href}/`);

    // Theme Toggle
    const toggleTheme = () => {
        setTheme(isDark ? "light" : "dark");
    };

    // Close All Menus
    const closeMenus = () => {
        setIsProfileOpen(false);
        setIsMobileMenuOpen(false);
    };

    // Scroll Detection
    useEffect(() => {
        const handleScroll = () => {
            const y = window.scrollY;

            // Back at the very top: normal navbar
            if (y <= TOP_OFFSET) {
                setIsScrolled(false);
                setIsHidden(false);
                lastScrollY.current = y;
                return;
            }

            setIsScrolled(true);

            const delta = y - lastScrollY.current;
            if (Math.abs(delta) < SCROLL_DELTA) return;

            if (delta > 0 && y > HIDE_AFTER) {
                setIsHidden(true); // scrolling down
            } else if (delta < 0) {
                setIsHidden(false); // scrolling up
            }

            lastScrollY.current = y;
        };

        lastScrollY.current = window.scrollY;
        handleScroll();

        window.addEventListener("scroll", handleScroll, { passive: true });

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    // Outside Click / Escape
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as Node;

            if (!profileRef.current?.contains(target)) {
                setIsProfileOpen(false);
            }
        };

        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setIsProfileOpen(false);
                setIsMobileMenuOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleEscape);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleEscape);
        };
    }, []);

    // Sign Out
    const handleSignOut = async () => {
        if (isSigningOut) return;

        try {
            setIsSigningOut(true);

            const { error } = await signOut();

            if (error) {
                console.error("Sign out error:", error);
                toast.error(error.message || "Failed to sign out.");
                return;
            }

            closeMenus();

            toast.success("Logged out successfully!");

            router.replace("/");
            router.refresh();
        } catch (error) {
            console.error("Sign out exception:", error);
            toast.error("Something went wrong. Please try again.");
        } finally {
            setIsSigningOut(false);
        }
    };

    // Never hide the navbar while a menu is open
    const shouldHide = isHidden && !isMobileMenuOpen && !isProfileOpen;

    // Pill shape after scrolling or while the mobile menu is open
    const isPill = isScrolled || isMobileMenuOpen;

    return (
        <>
            {/* Keeps page content below the fixed navbar */}
            <div aria-hidden className="h-16" />

            <header
                onFocusCapture={() => setIsHidden(false)}
                className={`fixed inset-x-0 top-0 z-50 transition-transform duration-300 ease-out ${shouldHide ? "-translate-y-full" : "translate-y-0"
                    }`}
            >
                {/* Shell: full-width bar at the top, floating pill after scrolling */}
                <div
                    className={`mx-auto border backdrop-blur-xl transition-all duration-300 ease-out ${isPill
                        ? "mt-3 w-[96%] max-w-5xl rounded-full border-border bg-background/90 shadow-(--shadow-pop)"
                        : "mt-0 w-full max-w-[100vw] rounded-none border-transparent bg-background/85 shadow-none"
                        }`}
                >
                    <div
                        className={`mx-auto transition-all duration-300 ease-out ${isPill ? "w-[92%]" : "w-[92%] xl:w-[80%]"
                            }`}
                    >
                        <nav className="relative flex h-16 items-center justify-between">

                            {/* Logo */}
                            <Link
                                href="/"
                                prefetch={false}
                                onClick={(e) => {
                                    closeMenus();

                                    if (window.location.pathname === "/") {
                                        e.preventDefault();

                                        // Remove #footer from URL
                                        window.history.replaceState(null, "", "/");

                                        window.scrollTo({
                                            top: 0,
                                            left: 0,
                                            behavior: "smooth",
                                        });
                                    }
                                }}
                                className="group flex items-center gap-2.5"
                            >
                                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:-rotate-6 dark:text-stone-900">
                                    <UtensilsCrossed className="h-5 w-5" strokeWidth={2.2} />
                                </div>

                                <span className="font-heading text-xl font-bold tracking-tight text-foreground">
                                    CaterFlow
                                </span>
                            </Link>

                            {/* Desktop Navigation */}
                            <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 lg:flex">
                                {navItems.map((item) => {
                                    const isActive = isActiveRoute(item.href);

                                    return (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            prefetch={false}
                                            aria-current={isActive ? "page" : undefined}
                                            className={`group relative rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200 ${isActive
                                                ? "text-orange-700 dark:text-amber-400"
                                                : "text-stone-600 hover:text-stone-900 dark:text-stone-300 dark:hover:text-white"
                                                }`}
                                        >
                                            {item.label}

                                            <span
                                                className={`absolute bottom-1 left-3 right-3 h-0.5 origin-left rounded-full bg-orange-700 transition-transform duration-300 ease-out dark:bg-amber-400 ${isActive
                                                    ? "scale-x-100"
                                                    : "scale-x-0 group-hover:scale-x-100"
                                                    }`}
                                            />
                                        </Link>
                                    );
                                })}
                            </nav>

                            {/* Shared Actions - Desktop & Mobile */}
                            <div className="flex items-center gap-2 md:gap-3">

                                {/* Theme Toggle */}
                                <button
                                    type="button"
                                    onClick={toggleTheme}
                                    aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
                                    title={`Switch to ${isDark ? "light" : "dark"} mode`}
                                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-stone-600 transition-all hover:bg-orange-100 hover:text-orange-700 dark:text-stone-300 dark:hover:bg-emerald-900/50 dark:hover:text-amber-400"
                                >
                                    {isDark ? <Sun size={19} /> : <Moon size={19} />}
                                </button>

                                {/* Authentication Loading */}
                                {!mounted || isPending ? (
                                    <div className="hidden items-center gap-2 lg:flex">
                                        <div className="size-9 animate-pulse rounded-lg bg-muted" />
                                        <div className="h-9 w-20 animate-pulse rounded-lg bg-muted" />
                                    </div>
                                ) : isAuthenticated && user ? (

                                    /* Profile Dropdown */
                                    <div ref={profileRef} className="relative hidden lg:block">
                                        <button
                                            type="button"
                                            onClick={() => setIsProfileOpen((prev) => !prev)}
                                            aria-expanded={isProfileOpen}
                                            aria-haspopup="true"
                                            className="flex cursor-pointer items-center gap-2.5 rounded-full border border-[color-mix(in_oklab,--theme(--color-secondary),black_12%)] bg-secondary px-2 py-1.5 transition duration-200 hover:brightness-95 dark:border-[color-mix(in_oklab,--theme(--color-pine),black_25%)] dark:bg-pine dark:hover:brightness-125"
                                        >
                                            <div className={`flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border border-foreground/30 text-xs font-semibold ${user.image ? "" : "bg-primary text-primary-foreground"}`}>
                                                {user.image ? (
                                                    <Image
                                                        src={user.image}
                                                        alt={user.name || "User Avatar"}
                                                        width={36}
                                                        height={36}
                                                        referrerPolicy="no-referrer"
                                                        className="h-full w-full object-cover"
                                                    />
                                                ) : (
                                                    userInitials
                                                )}
                                            </div>

                                            <div className="hidden text-left xl:block">
                                                <p className="max-w-30 truncate text-xs font-semibold text-foreground dark:text-white">
                                                    {user.name}
                                                </p>
                                                <p className="text-[10px] text-muted-foreground dark:text-white/70">
                                                    {roleText}
                                                </p>
                                            </div>

                                            <ChevronDown
                                                className={`h-4 w-4 text-muted-foreground transition-transform duration-200 dark:text-white/70 ${isProfileOpen ? "rotate-180" : ""
                                                    }`}
                                            />
                                        </button>

                                        {isProfileOpen && (
                                            <div className="absolute right-0 top-full z-50 mt-2 w-64 overflow-hidden rounded-2xl border border-[color-mix(in_oklab,--theme(--color-secondary),black_12%)] bg-background p-1 dark:border-[color-mix(in_oklab,--theme(--color-pine),black_25%)] dark:bg-[color-mix(in_oklab,--theme(--color-pine),white_10%)] shadow-(--shadow-pop)">
                                                <div className="border-b border-border px-3 py-2">
                                                    <p className="truncate text-sm font-semibold text-foreground dark:text-white">
                                                        {user.name}
                                                    </p>
                                                    <p className="mt-1 truncate text-xs text-muted-foreground dark:text-white/70">
                                                        {user.email}
                                                    </p>
                                                    <span className="mt-1.5 inline-flex items-center rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-medium text-brand-text dark:bg-pine">
                                                        {roleText}
                                                    </span>
                                                </div>

                                                <Link
                                                    href={`/dashboard/${role}`}
                                                    prefetch={false}
                                                    onClick={closeMenus}
                                                    className="mt-1 flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-foreground transition-colors hover:bg-secondary dark:text-white dark:hover:bg-pine"
                                                >
                                                    <LayoutDashboard className="h-4 w-4 text-brand-text" />
                                                    Dashboard
                                                </Link>

                                                <Link
                                                    href={profileHref}
                                                    prefetch={false}
                                                    onClick={closeMenus}
                                                    className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-foreground transition-colors hover:bg-secondary dark:text-white dark:hover:bg-pine"
                                                >
                                                    <UserRound className="h-4 w-4 text-muted-foreground" />
                                                    Profile
                                                </Link>

                                                <div className="my-1 border-t border-border" />

                                                <button
                                                    type="button"
                                                    onClick={handleSignOut}
                                                    disabled={isSigningOut}
                                                    className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm text-danger transition-colors hover:bg-danger-soft disabled:cursor-not-allowed disabled:opacity-50"
                                                >
                                                    <LogOut className="h-4 w-4" />
                                                    {isSigningOut ? "Logging out..." : "Logout"}
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                ) : (

                                    /* Desktop Authentication Links */
                                    <div className="hidden items-center gap-2 lg:flex">
                                        <Link
                                            href="/signin"
                                            prefetch={false}
                                            className="inline-flex h-10 items-center justify-center rounded-lg px-5 text-sm font-semibold text-foreground transition-colors duration-200 hover:bg-muted"
                                        >
                                            Login
                                        </Link>
                                        <Link
                                            href="/signup"
                                            prefetch={false}
                                            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-primary-hover dark:text-stone-900"
                                        >
                                            Register
                                        </Link>
                                    </div>
                                )}

                                {/* Mobile Menu Toggle */}
                                <button
                                    type="button"
                                    aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                                    aria-expanded={isMobileMenuOpen}
                                    onClick={() => {
                                        setIsMobileMenuOpen((prev) => !prev);
                                        setIsProfileOpen(false);
                                    }}
                                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors hover:bg-muted lg:hidden"
                                >
                                    {isMobileMenuOpen ? (
                                        <X className="h-5 w-5" />
                                    ) : (
                                        <Menu className="h-5 w-5" />
                                    )}
                                </button>
                            </div>
                        </nav>
                    </div>
                </div>

                {/* Mobile Navigation: separate card below the navbar
                    "invisible" when closed so hidden links can't be reached with Tab */}
                <div
                    aria-hidden={!isMobileMenuOpen}
                    className={`absolute inset-x-0 top-full mx-auto mt-2 max-h-[calc(100dvh-6.5rem)] w-[96%] max-w-5xl overflow-y-auto rounded-3xl border border-border bg-background shadow-(--shadow-pop) transition-all duration-300 ease-out lg:hidden ${isMobileMenuOpen
                        ? "visible translate-y-0 opacity-100"
                        : "invisible -translate-y-2 opacity-0"
                        }`}
                >
                    <div className="space-y-3 p-4">
                        <nav className="flex flex-col gap-1">
                            {navItems.map((item) => {
                                const isActive = isActiveRoute(item.href);

                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        prefetch={false}
                                        onClick={closeMenus}
                                        aria-current={isActive ? "page" : undefined}
                                        className={`group flex items-center justify-between rounded-xl px-3.5 py-3 text-sm font-medium transition-colors ${isActive
                                            ? "bg-primary-soft text-brand-text"
                                            : "text-foreground hover:bg-muted"
                                            }`}
                                    >
                                        {item.label}
                                        <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                                    </Link>
                                );
                            })}
                        </nav>

                        {/* Logged-in Users */}
                        {mounted && !isPending && isAuthenticated && user && (
                            <div className="space-y-3 border-t border-border pt-4">
                                <div className="flex items-center gap-3 rounded-2xl border border-[color-mix(in_oklab,--theme(--color-secondary),black_12%)] bg-secondary p-3 dark:border-[color-mix(in_oklab,--theme(--color-pine),black_25%)] dark:bg-pine">
                                    <div className={`flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-foreground/30 text-sm font-semibold ${user.image ? "" : "bg-primary text-primary-foreground"}`}>
                                        {user.image ? (
                                            <Image
                                                src={user.image}
                                                alt={user.name || "User Avatar"}
                                                width={44}
                                                height={44}
                                                referrerPolicy="no-referrer"
                                                className="h-full w-full object-cover"
                                            />
                                        ) : (
                                            userInitials
                                        )}
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <p className="truncate text-sm font-semibold text-foreground dark:text-white">
                                            {user.name}
                                        </p>
                                        <p className="truncate text-xs text-muted-foreground dark:text-white/70">
                                            {user.email}
                                        </p>
                                        <span className="mt-1 inline-flex rounded-full bg-background px-2 py-0.5 text-[10px] font-medium text-brand-text">
                                            {roleText}
                                        </span>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-2">
                                    <Link
                                        href={`/dashboard/${role}`}
                                        prefetch={false}
                                        onClick={closeMenus}
                                        className="flex items-center justify-center gap-2 rounded-full border border-border px-3 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
                                    >
                                        <LayoutDashboard className="h-4 w-4 text-brand-text" />
                                        Dashboard
                                    </Link>
                                    <Link
                                        href={profileHref}
                                        prefetch={false}
                                        onClick={closeMenus}
                                        className="flex items-center justify-center gap-2 rounded-full border border-border px-3 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
                                    >
                                        <UserRound className="h-4 w-4 text-muted-foreground" />
                                        Profile
                                    </Link>
                                </div>

                                <button
                                    type="button"
                                    onClick={handleSignOut}
                                    disabled={isSigningOut}
                                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-danger/30 px-3 py-2.5 text-sm font-semibold text-danger transition-colors hover:bg-danger-soft disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    <LogOut className="h-4 w-4" />
                                    {isSigningOut ? "Logging out..." : "Logout"}
                                </button>
                            </div>
                        )}

                        {/* Guests */}
                        {mounted && !isPending && (!isAuthenticated || !user) && (
                            <div className="grid grid-cols-2 gap-2 border-t border-border pt-4">
                                <Link
                                    href="/signin"
                                    prefetch={false}
                                    onClick={closeMenus}
                                    className="flex items-center justify-center rounded-full border border-border px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
                                >
                                    Login
                                </Link>
                                <Link
                                    href="/signup"
                                    prefetch={false}
                                    onClick={closeMenus}
                                    className="flex items-center justify-center rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
                                >
                                    Register
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </header>
        </>
    );
}

// Navbar Wrapper
export default function Navbar() {
    return (
        <Suspense fallback={<div aria-hidden className="h-16" />}>
            <NavbarContent />
        </Suspense>
    );
}