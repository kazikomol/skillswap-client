"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Star, BriefcaseBusiness, ArrowLeft, Wallet } from "lucide-react";
import toast from "react-hot-toast";
import { api, usd, formatDate } from "../api";
import { Avatar, Loading, EmptyState, useTitle, primaryBtn } from "../components/ui";

export default function FreelancerProfile() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  useTitle(data ? data.freelancer.name : "Freelancer Profile");

  useEffect(() => {
    api(`/api/freelancers/${id}`)
      .then(setData)
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <main className="mx-auto max-w-5xl px-4 py-10"><Loading text="Loading profile..." /></main>;
  if (!data) return (
    <main className="mx-auto max-w-3xl px-4 py-20 text-center">
      <h1 className="font-display text-3xl font-bold text-[#173f35]">Freelancer not found</h1>
      <Link href="/browse-freelancers" className={`${primaryBtn} mt-6`}>Back to freelancers</Link>
    </main>
  );

  const f = data.freelancer;
  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <Link href="/browse-freelancers" className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2e6b57] hover:underline">
        <ArrowLeft size={15} /> Back to all freelancers
      </Link>
      <section className="mt-5 rounded-3xl border border-[#e3d9c6] bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-start gap-5">
          <Avatar name={f.name} photoURL={f.photoURL} size="lg" />
          <div className="min-w-0 flex-1">
            <h1 className="font-display text-3xl font-bold text-[#173f35] sm:text-4xl">{f.name}</h1>
            <p className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-bold text-stone-600">
              <span className="flex items-center gap-1 text-[#8a5a12]"><Star size={15} fill="currentColor" /> {f.rating ? f.rating.toFixed(1) : "New"} ({f.reviewCount} reviews)</span>
              <span className="flex items-center gap-1"><BriefcaseBusiness size={15} /> {f.finishedJobs} finished jobs</span>
              <span className="flex items-center gap-1"><Wallet size={15} /> {usd(f.totalEarnings)} earned</span>
            </p>
            {f.bio && <p className="mt-4 max-w-2xl leading-relaxed text-stone-700">{f.bio}</p>}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {(f.skills || []).map((skill) => (
                <span key={skill} className="rounded-full bg-[#f3ecdc] px-3 py-1 text-xs font-bold text-[#173f35]">{skill}</span>
              ))}
            </div>
          </div>
          {f.hourlyRate > 0 && (
            <div className="rounded-2xl bg-[#173f35] px-5 py-4 text-center text-white">
              <p className="text-[11px] font-extrabold tracking-widest text-[#f2b33d] uppercase">Hourly rate</p>
              <p className="font-display text-3xl font-bold">${f.hourlyRate}<span className="text-sm text-[#c9d4cd]">/hr</span></p>
            </div>
          )}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold text-[#173f35]">Client reviews</h2>
        {data.reviews.length === 0 ? (
          <div className="mt-4"><EmptyState title="No reviews yet" message="Reviews from clients will appear here after finished work is approved." /></div>
        ) : (
          <div className="mt-4 space-y-3">
            {data.reviews.map((review) => (
              <article key={review.id} className="rounded-2xl border border-[#e3d9c6] bg-white p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-bold text-[#173f35]">{review.reviewerName}</p>
                  <p className="flex items-center gap-0.5 text-[#c4552d]" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star key={i} size={15} fill={i < review.rating ? "currentColor" : "none"} className={i < review.rating ? "" : "text-stone-300"} />
                    ))}
                  </p>
                </div>
                <p className="mt-1 text-xs font-semibold text-stone-500">{review.taskTitle} · {formatDate(review.createdAt)}</p>
                <p className="mt-2.5 text-sm leading-relaxed text-stone-700">“{review.comment}”</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
