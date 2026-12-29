
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/services/client";
import { Mail, Lock, ArrowRight, Loader2 } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const supabase = createClient();

  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");

    try {
      if (isSignup) {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
        });

        if (error) throw error;

        if (data.session) {
          router.replace("/");
          router.refresh();
        } else {
          setMessage(
            "Account created. Check your email to confirm your account before logging in."
          );
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;

        router.replace("/");
        router.refresh();
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F7F9FC] px-5 py-10">
      <div className="w-full max-w-[420px]">

        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF2FF] text-3xl">
            <img src="/logo.svg" alt="" className="h-full w-full rounded-2xl" />
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-[#202B3C]">
            Jemsfinn
          </h1>

          <p className="mt-2 text-sm text-[#8995A6]">
            Your money. Your clarity. Your control.
          </p>
        </div>

        <div className="rounded-2xl border border-[#E9EDF3] bg-white p-7 shadow-sm sm:p-9">
          <h2 className="text-xl font-semibold text-[#202B3C]">
            {isSignup ? "Create your account" : "Welcome back"}
          </h2>

          <p className="mt-2 text-sm text-[#8995A6]">
            {isSignup
              ? "Set up your personal finance workspace."
              : "Sign in to access your financial dashboard."}
          </p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-[#455468]">
                Email address
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-[#E5EAF1] px-4 focus-within:border-[#7BA7E8]">
                <Mail size={17} className="text-[#9AA5B4]" />

                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="h-12 w-full bg-transparent text-sm outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#455468]">
                Password
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-[#E5EAF1] px-4 focus-within:border-[#7BA7E8]">
                <Lock size={17} className="text-[#9AA5B4]" />

                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="h-12 w-full bg-transparent text-sm outline-none"
                />
              </div>
            </div>

            {error && (
              <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {error}
              </p>
            )}

            {message && (
              <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
                {message}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#e2622b] text-sm font-semibold text-white transition hover:bg-[#356DBD] disabled:opacity-60"
            >
              {loading ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                <>
                  {isSignup ? "Create account" : "Sign in"}
                  <ArrowRight size={17} />
                </>
              )}
            </button>
          </form>

          <div className="mt-7 border-t border-[#EDF0F4] pt-6 text-center">
            <p className="text-sm text-[#8995A6]">
              {isSignup
                ? "Already have an account?"
                : "Don't have an account yet?"}
            </p>

            <button
              onClick={() => {
                setIsSignup(!isSignup);
                setError("");
                setMessage("");
              }}
              className="mt-2 text-sm font-semibold text-[#e2622b] hover:text-[#356DBD]"
            >
              {isSignup ? "Sign in instead" : "Create an account"}
            </button>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-[#A1AAB7]">
          Personal finance, made simpler.
        </p>

        <div className="mt-4 text-center">
          <Link href="/" className="text-xs text-[#8995A6] hover:text-[#e2622b]">
            Back to dashboard
          </Link>
        </div>
      </div>
    </main>
  );
}