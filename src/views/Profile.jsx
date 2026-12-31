"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { api } from "../api";
import { useAuth } from "../context/AuthContext";
import { Avatar, Loading, useTitle, inputClass, labelClass, primaryBtn, outlineBtn } from "../components/ui";

export default function Profile() {
  useTitle("My Profile");
  const { user, setUser } = useAuth();
  const [form, setForm] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || "", photoURL: user.photoURL || "",
        skills: (user.skills || []).join(", "), bio: user.bio || "",
        hourlyRate: user.hourlyRate || "",
      });
    }
  }, [user]);

  if (!user || !form) return <main className="mx-auto max-w-3xl px-4 py-16"><Loading text="Loading your profile..." /></main>;

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const data = await api("/api/profile", {
        method: "PATCH",
        body: {
          name: form.name, photoURL: form.photoURL, bio: form.bio,
          hourlyRate: Number(form.hourlyRate || 0),
          skills: form.skills.split(",").map((s) => s.trim()).filter(Boolean),
        },
      });
      setUser(data.user);
      toast.success(data.message);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <section className="rounded-3xl border border-[#e3d9c6] bg-white p-7 sm:p-10">
        <div className="flex flex-wrap items-center gap-4">
          <Avatar name={form.name || user.name} photoURL={form.photoURL} size="lg" />
          <div>
            <h1 className="font-display text-3xl font-bold text-[#173f35]">My profile</h1>
            <p className="mt-0.5 text-sm font-semibold text-stone-500">
              {user.email} · <span className="capitalize">{user.role}</span>
            </p>
          </div>
          {user.role === "freelancer" && (
            <Link href={`/freelancers/${user.id}`} className={`${outlineBtn} ml-auto`}>View public profile</Link>
          )}
        </div>

        <form onSubmit={submit} className="mt-8 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="name">Name</label>
              <input id="name" required value={form.name} onChange={set("name")} className={inputClass} />
            </div>
            <div>
              <label className={labelClass} htmlFor="photoURL">Profile photo link</label>
              <input id="photoURL" type="url" value={form.photoURL} onChange={set("photoURL")}
                placeholder="https://... (optional)" className={inputClass} />
            </div>
          </div>
          {user.role === "freelancer" && (
            <>
              <div className="grid gap-4 sm:grid-cols-[1fr_180px]">
                <div>
                  <label className={labelClass} htmlFor="skills">Skills / tags</label>
                  <input id="skills" value={form.skills} onChange={set("skills")}
                    placeholder="React, Tailwind CSS, Node.js" className={inputClass} />
                  <p className="mt-1 text-xs text-stone-400">Separate skills with commas.</p>
                </div>
                <div>
                  <label className={labelClass} htmlFor="hourlyRate">Hourly rate (USD)</label>
                  <input id="hourlyRate" type="number" min="0" max="500" step="1" value={form.hourlyRate}
                    onChange={set("hourlyRate")} placeholder="15" className={inputClass} />
                </div>
              </div>
              <div>
                <label className={labelClass} htmlFor="bio">Bio</label>
                <textarea id="bio" rows="4" maxLength="600" value={form.bio} onChange={set("bio")}
                  placeholder="Tell clients what you do, who you help, and what kind of tasks you finish well."
                  className={inputClass} />
              </div>
            </>
          )}
          <button disabled={busy} className={primaryBtn}>{busy ? "Saving..." : "Save profile"}</button>
        </form>
      </section>
    </main>
  );
}
