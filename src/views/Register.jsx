"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, BriefcaseBusiness, Hammer } from "lucide-react";
import toast from "react-hot-toast";
import { Button, Input } from "@heroui/react";
import { useAuth } from "../context/AuthContext";
import { api } from "../api";
import { useTitle, inputClass, labelClass, primaryBtn, outlineBtn } from "../components/ui";

export default function Register() {
  useTitle("Create Account");
  const { user, loading, register } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", photoURL: "", password: "", role: "freelancer", skills: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [googleReady, setGoogleReady] = useState(false);

  useEffect(() => {
    if (!loading && user) {
      router.replace(user.role === "client" ? "/" : `/dashboard/${user.role}`);
    }
  }, [loading, user, router]);

  useEffect(() => {
    api("/api/auth/providers").then((data) => setGoogleReady(data.google)).catch(() => {});
  }, []);

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6 || !/[A-Z]/.test(form.password) || !/[a-z]/.test(form.password)) {
      toast.error("Password must be at least 6 characters with 1 capital letter and 1 lowercase letter.");
      return;
    }
    setBusy(true);
    try {
      const user = await register({
        name: form.name, email: form.email, photoURL: form.photoURL,
        password: form.password, role: form.role,
        skills: form.role === "freelancer"
          ? form.skills.split(",").map((s) => s.trim()).filter(Boolean)
          : [],
      });
      toast.success("Account created. Welcome to SkillSwap.");
      router.push(user.role === "client" ? "/" : `/dashboard/${user.role}`);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  if (loading || user) return null;

  return (
    <main className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <section className="rounded-3xl border border-[#e3d9c6] bg-white p-7 sm:p-10">
        <h1 className="font-display text-3xl font-bold text-[#173f35]">Create your account</h1>
        <p className="mt-1.5 text-sm text-stone-500">One account, one role. Choose the side you will use most.</p>

        <div className="mt-7 grid grid-cols-2 gap-3">
          {[
            { role: "client", icon: BriefcaseBusiness, title: "I am a Client", note: "I want to post tasks" },
            { role: "freelancer", icon: Hammer, title: "I am a Freelancer", note: "I want to do tasks" },
          ].map((option) => (
            <button
              key={option.role}
              type="button"
              onClick={() => setForm({ ...form, role: option.role })}
              className={`rounded-2xl border-2 p-4 text-left transition ${form.role === option.role ? "border-[#173f35] bg-[#f3ecdc]" : "border-[#e3d9c6] hover:border-[#173f35]"}`}
            >
              <option.icon size={22} className="text-[#173f35]" />
              <span className="mt-2 block font-extrabold text-[#173f35]">{option.title}</span>
              <span className="text-xs font-semibold text-stone-500">{option.note}</span>
            </button>
          ))}
        </div>

        <form onSubmit={submit} className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="name">Full name</label>
              <Input id="name" required value={form.name} onChange={set("name")} placeholder="Example: Arif Chowdhury" className={inputClass} />
            </div>
            <div>
              <label className={labelClass} htmlFor="email">Email</label>
              <Input id="email" type="email" required autoComplete="email" value={form.email} onChange={set("email")} placeholder="you@example.com" className={inputClass} />
            </div>
          </div>
          <div>
            <label className={labelClass} htmlFor="photoURL">Photo URL <span className="font-semibold text-stone-400">(optional)</span></label>
            <Input id="photoURL" type="url" value={form.photoURL} onChange={set("photoURL")} placeholder="https://... (leave empty to use your initials)" className={inputClass} />
          </div>
          {form.role === "freelancer" && (
            <div>
              <label className={labelClass} htmlFor="skills">Your skills</label>
              <Input id="skills" value={form.skills} onChange={set("skills")} placeholder="React, Tailwind CSS, Node.js" className={inputClass} />
              <p className="mt-1 text-xs text-stone-400">Separate skills with commas. These show beside your name.</p>
            </div>
          )}
          <div>
            <label className={labelClass} htmlFor="password">Password</label>
            <div className="relative">
              <Input id="password" type={showPassword ? "text" : "password"} required minLength="6" autoComplete="new-password"
                value={form.password} onChange={set("password")} placeholder="At least 6 characters, 1 capital + 1 lowercase" className={`${inputClass} pr-11`} />
              <button type="button" onClick={() => setShowPassword((v) => !v)}
                className="absolute top-1/2 right-3 -translate-y-1/2 text-stone-500 hover:text-[#173f35]"
                aria-label={showPassword ? "Hide password" : "Show password"}>
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>
          <Button type="submit" isDisabled={busy} className={`${primaryBtn} w-full py-3`}>
            {busy ? "Creating account..." : `Join as ${form.role === "client" ? "Client" : "Freelancer"}`}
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
              toast.error("Google login is not configured yet. Please register with email and password.");
              return;
            }
            window.location.href = `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/auth/google`;
          }}
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full border border-current text-xs font-extrabold">G</span>
          Continue with Google as Client
        </Button>

        <p className="mt-2.5 text-center text-xs font-semibold text-stone-400">
          Google accounts are saved as Client. Want to work as a freelancer? Use the email form above and choose Freelancer.
        </p>
        <p className="mt-7 text-center text-sm text-stone-500">
          Already have an account?{" "}
          <Link href="/login" className="font-bold text-[#c4552d] hover:underline">Login</Link>
        </p>
      </section>
    </main>
  );
}
