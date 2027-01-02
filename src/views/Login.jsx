"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Eye, EyeOff, ArrowLeftRight } from "lucide-react";
import toast from "react-hot-toast";
import { Button, Input } from "@heroui/react";
import { useAuth } from "../context/AuthContext";
import { api } from "../api";
import { useTitle, inputClass, labelClass, primaryBtn, outlineBtn } from "../components/ui";

export default function Login() {
  useTitle("Login");
  const { user, loading, login } = useAuth();
  const router = useRouter();
  const params = useSearchParams();
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [googleReady, setGoogleReady] = useState(false);

  useEffect(() => {
    if (!loading && user) {
      const from = params.get("from");
      const safeFrom = from && from.startsWith("/") && !from.startsWith("//") ? from : null;
      router.replace(safeFrom || (user.role === "client" ? "/" : `/dashboard/${user.role}`));
    }
  }, [loading, user, router, params]);

  useEffect(() => {
    api("/api/auth/providers").then((data) => setGoogleReady(data.google)).catch(() => {});
    const error = params.get("error");
    if (error === "blocked") toast.error("Your account has been blocked by the admin.");
    if (error === "google") toast.error("Google login did not finish. Please try email login.");
  }, [params]);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const user = await login(form.email, form.password);
      toast.success(`Welcome back, ${user.name.split(" ")[0]}.`);
      router.push(params.get("from") || (user.role === "client" ? "/" : `/dashboard/${user.role}`));
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  if (loading || user) return null;

  return (
    <main className="mx-auto grid max-w-5xl gap-0 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:py-16">
      <section className="hidden rounded-l-3xl bg-[#173f35] p-10 text-white lg:block">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f2b33d] text-[#173f35]">
          <ArrowLeftRight size={24} strokeWidth={2.6} />
        </span>
        <h1 className="mt-8 font-display text-4xl leading-tight font-bold">Good to see you again.</h1>
        <p className="mt-4 leading-relaxed text-[#c9d4cd]">
          Check your proposals, see if a client replied, or post the next small task
          your business has been putting off.
        </p>
        <div className="mt-10 space-y-3 text-sm font-semibold">
          <p className="rounded-xl bg-white/10 px-4 py-3">Clients approve work before money is released.</p>
          <p className="rounded-xl bg-white/10 px-4 py-3">Freelancers see every payment in their earnings history.</p>
        </div>
      </section>

      <section className="rounded-3xl border border-[#e3d9c6] bg-white p-7 sm:p-10 lg:rounded-l-none">
        <h2 className="font-display text-3xl font-bold text-[#173f35]">Login</h2>
        <p className="mt-1.5 text-sm text-stone-500">Use the email you registered with.</p>

        <form onSubmit={submit} className="mt-7 space-y-4">
          <div>
            <label className={labelClass} htmlFor="email">Email</label>
            <Input id="email" type="email" required autoComplete="email" value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com" className={inputClass} />
          </div>
          <div>
            <label className={labelClass} htmlFor="password">Password</label>
            <div className="relative">
              <Input id="password" type={showPassword ? "text" : "password"} required autoComplete="current-password"
                value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="Your password" className={`${inputClass} pr-11`} />
              <button type="button" onClick={() => setShowPassword((v) => !v)}
                className="absolute top-1/2 right-3 -translate-y-1/2 text-stone-500 hover:text-[#173f35]"
                aria-label={showPassword ? "Hide password" : "Show password"}>
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>
          <Button type="submit" isDisabled={busy} className={`${primaryBtn} w-full py-3`}>
            {busy ? "Logging in..." : "Login"}
          </Button>
        </form>

        <div className="my-6 flex items-center gap-3 text-xs font-bold text-stone-400">
          <span className="h-px flex-1 bg-[#e3d9c6]" /> OR <span className="h-px flex-1 bg-[#e3d9c6]" />
        </div>
        <Button
          variant="outline"
          className={`${outlineBtn} w-full py-3`}
          onPress={() => {
            if (!googleReady) {
              toast.error("Google login is not configured yet. Please use email and password.");
              return;
            }
            window.location.href = "/api/auth/google";
          }}
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full border border-current text-xs font-extrabold">G</span>
          Continue with Google
        </Button>
        <p className="mt-2.5 text-center text-xs font-semibold text-stone-400">New Google accounts join as Client. Freelancers register with email below.</p>

        <p className="mt-7 text-center text-sm text-stone-500">
          New to SkillSwap?{" "}
          <Link href="/register" className="font-bold text-[#c4552d] hover:underline">Create an account</Link>
        </p>
      </section>
    </main>
  );
}
