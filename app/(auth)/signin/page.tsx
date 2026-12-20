import type { Metadata } from "next";
import { Suspense } from "react";
import SignIn from "./SignIn";

export const metadata: Metadata = {
    title: "Sign In",
    description: "Sign in to your CaterFlow account to book catering and manage your orders.",
};

const SignInPage = () => {
    return (
        // useSearchParams() needs a Suspense boundary
        <Suspense
            fallback={
                <main className="flex min-h-screen items-center justify-center bg-background text-sm text-muted-foreground">
                    Loading...
                </main>
            }
        >
            <SignIn />
        </Suspense>
    );
};

export default SignInPage;