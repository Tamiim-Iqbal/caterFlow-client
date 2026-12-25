import type { Metadata } from "next";
import ContactForm from "./ContactForm";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <main className="mx-auto grid w-full max-w-5xl gap-10 px-4 py-14 md:grid-cols-2">
      <div>
        <h1 className="text-4xl font-extrabold">Contact us</h1>
        <p className="mt-4 text-muted-foreground">
          Questions about a booking, a package or joining as a catering partner? Send a message and our team will reply by email.
        </p>
      </div>
      <ContactForm />
    </main>
  );
}