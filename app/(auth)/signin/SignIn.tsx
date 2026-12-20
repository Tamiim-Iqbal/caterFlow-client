"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
    UtensilsCrossed,
    Mail,
    LockKeyhole,
    Eye,
    EyeOff,
    ArrowRight,
} from "lucide-react";
import { toast } from "react-hot-toast";
import { signIn } from "@/lib/auth-client";

const inputClass =
    "h-11 w-full rounded-xl border border-border bg-background pl-10 pr-4 text-sm text-foreground outline-none transition placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/15";

const SignIn = () => {
    const router = useRouter();
    const searchParams = useSearchParams();

    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    // Get the previous page URL
    const requestedCallback = searchParams.get("callbackUrl");

    // Allow only internal application paths
    const callbackURL =
        requestedCallback?.startsWith("/") &&
            !requestedCallback.startsWith("//") &&
            !requestedCallback.includes("\\")
            ? requestedCallback
            : "/";

    const handleSignIn = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (isLoading) return;

        const formData = new FormData(e.currentTarget);
        const email = String(formData.get("email") ?? "").trim();
        const password = String(formData.get("password") ?? "");

        if (!email || !password) {
            toast.error("Please enter your email and password.");
            return;
        }

        setIsLoading(true);

        try {
            const { error } = await signIn.email({ email, password });

            if (error) {
                toast.error("Invalid Email or Password");
                console.error("Sign-in error:", error);
                return;
            }

            toast.success("Signed in successfully!");
            router.replace(callbackURL);
            router.refresh();
        } catch (error) {
            console.error("Sign-in exception:", error);
            toast.error("Something went wrong. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleGoogleSignIn = async () => {
        try {
            const { error } = await signIn.social({
                provider: "google",
                callbackURL,
            });

            if (error) {
                toast.error(error.message || "Google sign in failed!");
            }
        } catch (error) {
            console.error("Google sign in error:", error);
            toast.error("Something went wrong. Please try again.");
        }
    };

    return (
        <main className="flex min-h-screen items-center justify-center bg-background px-4 py-8 transition-colors duration-300">
            <div className="w-full max-w-md rounded-2xl border border-border bg-card px-6 py-8 shadow-lg shadow-black/5 sm:px-8">

                {/* Header */}
                <div className="mb-6 text-center">
                    <Link href="/" className="mb-3 inline-flex items-center justify-center gap-2.5">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                            <UtensilsCrossed size={22} strokeWidth={2.2} />
                        </div>

                        <span className="font-heading text-2xl font-bold tracking-tight text-foreground">
                            CaterFlow
                        </span>
                    </Link>

                    <h1 className="text-2xl font-bold tracking-tight text-foreground">
                        Welcome back
                    </h1>

                    <p className="mt-2 text-xs leading-5 text-muted-foreground">
                        Sign in to book catering and track your orders
                    </p>
                </div>

                <form onSubmit={handleSignIn} className="space-y-4">

                    {/* Email */}
                    <div>
                        <label htmlFor="email" className="mb-2 block text-xs font-semibold text-foreground">
                            Email Address
                        </label>

                        <div className="relative">
                            <Mail
                                size={16}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                            />

                            <input
                                id="email"
                                name="email"
                                type="email"
                                placeholder="name@example.com"
                                autoComplete="email"
                                required
                                className={inputClass}
                            />
                        </div>
                    </div>

                    {/* Password */}
                    <div>
                        <label htmlFor="password" className="mb-2 block text-xs font-semibold text-foreground">
                            Password
                        </label>

                        <div className="relative">
                            <LockKeyhole
                                size={16}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                            />

                            <input
                                id="password"
                                name="password"
                                type={showPassword ? "text" : "password"}
                                placeholder="••••••••"
                                autoComplete="current-password"
                                required
                                className={`${inputClass} pr-11`}
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword((prev) => !prev)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-muted-foreground transition hover:text-foreground"
                                aria-label={showPassword ? "Hide password" : "Show password"}
                            >
                                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                            </button>
                        </div>
                    </div>

                    {/* Sign In */}
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold text-primary-foreground transition hover:bg-primary-hover active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
                    >
                        {isLoading ? (
                            <>
                                <span className="size-4 animate-spin rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground" />
                                Signing In...
                            </>
                        ) : (
                            <>
                                Sign In
                                <ArrowRight size={16} />
                            </>
                        )}
                    </button>

                    {/* Divider */}
                    <div className="relative flex items-center">
                        <div className="grow border-t border-border" />

                        <span className="mx-4 text-xs font-medium text-muted-foreground">OR</span>

                        <div className="grow border-t border-border" />
                    </div>

                    {/* Google */}
                    <button
                        type="button"
                        onClick={handleGoogleSignIn}
                        className="flex h-10 w-full cursor-pointer items-center justify-center gap-3 rounded-xl border border-border bg-card text-xs font-medium text-foreground transition hover:bg-secondary"
                    >
                        <svg width="16" height="16" viewBox="0 0 48 48" aria-hidden="true">
                            <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z" />
                            <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.6 5.9c4.4-4.1 7-10.1 7-17.6z" />
                            <path fill="#FBBC05" d="M10.5 28.7c-.5-1.5-.8-3.1-.8-4.7s.3-3.2.8-4.7l-7.9-6.1C.9 16.4 0 20.1 0 24s.9 7.6 2.6 10.8l7.9-6.1z" />
                            <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z" />
                        </svg>

                        Sign in with Google
                    </button>

                </form>

                {/* Footer */}
                <p className="mt-7 text-center text-xs text-muted-foreground">
                    Don&apos;t have an account?{" "}
                    <Link
                        href="/signup"
                        className="font-semibold text-brand-text transition-colors hover:text-primary-hover"
                    >
                        Sign up
                    </Link>
                </p>

            </div>
        </main>
    );
};

export default SignIn;