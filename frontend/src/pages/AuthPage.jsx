import { Link } from "react-router-dom";
import { SignIn, SignUp } from "@clerk/react";
import { Logo } from "../components/site/Logo";

export default function AuthPage({ mode = "sign-in" }) {
  return (
    <main data-testid={`${mode}-page`} className="relative min-h-screen bg-[#FAFAF8] text-[#111111]">
      <div className="blueprint absolute inset-0 opacity-50" />
      <div className="relative mx-auto flex min-h-screen max-w-[1440px] flex-col px-5 py-6 sm:px-8">
        <Link to="/" data-testid="auth-home-link"><Logo light /></Link>
        <div className="flex flex-1 flex-col items-center justify-center py-10">
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.24em] text-[#5F6368]">Admin access</p>
          {mode === "sign-in"
            ? <SignIn routing="path" path="/sign-in" signUpUrl="/sign-up" withSignUp />
            : <SignUp routing="path" path="/sign-up" signInUrl="/sign-in" />}
        </div>
      </div>
    </main>
  );
}
