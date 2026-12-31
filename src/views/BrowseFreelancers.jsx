"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Search, Star, BriefcaseBusiness, ArrowRight } from "lucide-react";
import { api, usd } from "../api";
import { Avatar, Loading, EmptyState, useTitle, inputClass } from "../components/ui";

export default function BrowseFreelancers() {
  useTitle("Browse Freelancers");
  const [freelancers, setFreelancers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(true);
      api(`/api/freelancers${search.trim() ? `?search=${encodeURIComponent(search.trim())}` : ""}`)
        .then((data) => setFreelancers(data.freelancers))
        .catch(() => setFreelancers([]))
        .finally(() => setLoading(false));
    }, 250);
    return () => clearTimeout(timer);
  }, [search]);

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <p className="text-xs font-extrabold tracking-widest text-[#c4552d] uppercase">People on SkillSwap</p>
      <h1 className="mt-1 font-display text-4xl font-bold text-[#173f35]">Browse freelancers</h1>
      <p className="mt-2 max-w-2xl text-sm text-stone-600">
        Compare skills, star ratings, finished jobs and hourly rates before you post your task.
      </p>
      <div className="relative mt-8 max-w-xl">
        <Search size={17} className="absolute top-1/2 left-3.5 -translate-y-1/2 text-stone-400" />
        <input value={search} onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name or skill, example: React" className={`${inputClass} pl-10`} />
      </div>
      {loading ? <Loading text="Loading freelancers..." /> : freelancers.length === 0 ? (
        <div className="mt-8"><EmptyState title="No freelancer matched" message="Try a shorter name or a different skill." /></div>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {freelancers.map((f) => (
            <article key={f.id} className="flex h-full flex-col rounded-2xl border border-[#e3d9c6] bg-white p-5 transition hover:border-[#173f35]">
              <div className="flex items-center gap-3.5">
                <Avatar name={f.name} photoURL={f.photoURL} size="lg" />
                <div className="min-w-0">
                  <h2 className="truncate font-display text-lg font-bold text-[#173f35]">{f.name}</h2>
                  <p className="flex items-center gap-1 text-xs font-bold text-[#8a5a12]">
                    <Star size={13} fill="currentColor" /> {f.rating ? f.rating.toFixed(1) : "New"} ({f.reviewCount} review{f.reviewCount === 1 ? "" : "s"})
                  </p>
                </div>
                {f.hourlyRate > 0 && <p className="ml-auto text-right font-display text-lg font-bold text-[#c4552d]">${f.hourlyRate}<span className="text-xs text-stone-500">/hr</span></p>}
              </div>
              {f.bio && <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-stone-600">{f.bio}</p>}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {(f.skills || []).map((skill) => (
                  <span key={skill} className="rounded-full bg-[#f3ecdc] px-2.5 py-1 text-xs font-bold text-[#173f35]">{skill}</span>
                ))}
              </div>
              <p className="mt-4 flex items-center gap-1.5 text-xs font-bold text-stone-500">
                <BriefcaseBusiness size={14} /> {f.finishedJobs} finished job(s) · {usd(f.totalEarnings)} earned
              </p>
              <Link href={`/freelancers/${f.id}`}
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-[#f3ecdc] px-4 py-2.5 text-sm font-bold text-[#173f35] transition hover:bg-[#f2b33d]">
                View profile <ArrowRight size={16} />
              </Link>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
