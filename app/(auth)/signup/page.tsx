import type { Metadata } from "next";
import SignUp from "./SignUp";

export const metadata: Metadata = {
    title: "Create Account",
    description:
        "Create your CaterFlow account to explore catering packages and book services for your events.",
};

const SignUpPage = () => {
    return <SignUp />;
};

export default SignUpPage;