import type { Metadata } from "next";
import { Suspense } from "react";
import LoginForm from "./LoginForm";

export const metadata: Metadata = { title: "Sign in — Zinopha CMS", robots: { index: false, follow: false } };

export default function LoginPage() {
  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-[#120b22] px-5">
      <div aria-hidden="true" className="absolute -left-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-brand-blue/40 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-40 -right-20 h-[30rem] w-[30rem] rounded-full bg-brand-purple/40 blur-3xl" />
      <Suspense>
        <LoginForm />
      </Suspense>
    </main>
  );
}
