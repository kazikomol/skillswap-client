"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search, ClipboardList, Send, BadgeCheck, Code2, PenTool, PenLine,
  Megaphone, Shapes, ArrowRight, Star,
} from "lucide-react";
import { api, taka, CATEGORIES } from "../api";
import TaskCard from "../components/TaskCard";
import { Avatar, Loading, useTitle, amberBtn, outlineBtn } from "../components/ui";

const CATEGORY_ICONS = {
  Development: Code2, Design: PenTool, Writing: PenLine,
  Marketing: Megaphone, Other: Shapes,
};
const CATEGORY_NOTES = {
  Development: "Websites, bug fixes, WordPress",
  Design: "Logo, menu, social media posts",
  Writing: "Blog posts, product descriptions",
  Marketing: "Facebook ads, content plans",
  Other: "Video editing, data entry, and more",
};

export default function Home() {
  useTitle("");
  const router = useRouter();
  const [featured, setFeatured] = useState([]);
  const [freelancers, setFreelancers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    Promise.all([api("/api/tasks/featured"), api("/api/freelancers/top")])
      .then(([tasksData, freelancersData]) => {
        setFeatured(tasksData.tasks);
        setFreelancers(freelancersData.freelancers);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const submitSearch = (e) => {
    e.preventDefault();
    router.push(`/browse-tasks${search.trim() ? `?search=${encodeURIComponent(search.trim())}` : ""}`);
  };

  return (
    <main>
      {/* Hero */}
      <section className="paper-dots border-b border-[#e3d9c6]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:py-20">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-[#173f35]/25 bg-white px-3.5 py-1.5 text-xs font-extrabold tracking-wide text-[#173f35] uppercase">
              <span className="h-2 w-2 rounded-full bg-[#2e6b57]" /> Micro-tasks from real clients in Bangladesh
            </p>
            <h1 className="mt-5 font-display text-4xl leading-[1.08] font-bold text-[#173f35] sm:text-5xl lg:text-[56px]">
              Get your tasks done by{" "}
              <span className="text-[#c4552d]">skilled freelancers</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg">
              Post a small task, compare proposals from freelancers, pay through Stripe
              Checkout, and approve the finished work before the money is released.
            </p>
            <form onSubmit={submitSearch} className="mt-7 flex max-w-xl overflow-hidden rounded-2xl border border-[#d8cbb0] bg-white shadow-[0_12px_30px_-18px_rgba(23,63,53,0.5)]">
              <div className="flex flex-1 items-center gap-2 px-4">
                <Search size={18} className="shrink-0 text-stone-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Try “logo”, “reels” or “Excel”"
                  className="w-full border-0 py-3.5 text-sm shadow-none focus:shadow-none"
                />
              </div>
              <button className="bg-[#173f35] px-5 text-sm font-bold text-white hover:bg-[#0f2d26]">Search tasks</button>
            </form>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link href="/dashboard/client" className={amberBtn}>Post a Task <ArrowRight size={16} /></Link>
              <Link href="/browse-tasks" className={outlineBtn}>Browse Tasks</Link>
            </div>
          </div>

          {/* A sample of how a task moves, drawn as a work slip */}
          <div className="relative mx-auto w-full max-w-md rotate-1 rounded-2xl border border-[#e3d9c6] bg-white p-6 shadow-[0_24px_50px_-24px_rgba(23,63,53,0.45)]">
            <div className="absolute -top-3 left-6 rounded-full bg-[#f2b33d] px-3 py-1 text-xs font-extrabold text-[#173f35]">HOW A TASK MOVES</div>
            <ol className="mt-2 space-y-4 text-sm">
              {[
                ["1", "Client posts the task", "Budget and deadline are written clearly, no guessing."],
                ["2", "Freelancers send proposals", "Price, days needed and a short cover note."],
                ["3", "Client accepts and pays", "Payment is completed through Stripe Checkout."],
                ["4", "Work is submitted and approved", "Only then the money is released as earnings."],
              ].map(([step, title, note]) => (
                <li key={step} className="flex gap-3.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#173f35] font-display text-sm font-bold text-[#f2b33d]">{step}</span>
                  <span>
                    <span className="block font-extrabold text-[#173f35]">{title}</span>
                    <span className="text-stone-500">{note}</span>
                  </span>
                </li>
              ))}
            </ol>
            <div className="mt-5 flex items-center justify-between rounded-xl bg-[#f3ecdc] px-4 py-3 text-sm">
              <span className="font-bold text-[#173f35]">Example budget</span>
              <span className="font-display text-lg font-bold text-[#c4552d]">$45 – $180</span>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-extrabold tracking-widest text-[#c4552d] uppercase">Categories</p>
            <h2 className="mt-1 font-display text-3xl font-bold text-[#173f35]">What kind of work do you need?</h2>
          </div>
          <Link href="/browse-tasks" className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2e6b57] hover:underline">
            See all tasks <ArrowRight size={15} />
          </Link>
        </div>
        <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
          {CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category];
            return (
              <Link
                key={category}
                href={`/browse-tasks?category=${encodeURIComponent(category)}`}
                className="group rounded-2xl border border-[#e3d9c6] bg-white p-5 transition hover:border-[#173f35]"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f3ecdc] text-[#173f35] transition group-hover:bg-[#f2b33d]">
                  <Icon size={21} />
                </span>
                <h3 className="mt-3.5 font-display text-lg font-bold text-[#173f35]">{category}</h3>
                <p className="mt-0.5 text-sm text-stone-500">{CATEGORY_NOTES[category]}</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured tasks */}
      <section className="border-y border-[#e3d9c6] bg-[#f3ecdc]/60">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <p className="text-xs font-extrabold tracking-widest text-[#c4552d] uppercase">Fresh on the board</p>
          <h2 className="mt-1 font-display text-3xl font-bold text-[#173f35]">Featured tasks</h2>
          <p className="mt-2 max-w-2xl text-sm text-stone-600">The six latest open tasks. Send a proposal before the deadline closes.</p>
          {loading ? <Loading text="Loading featured tasks..." /> : (
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((task) => <TaskCard key={task.id} task={task} />)}
            </div>
          )}
        </div>
      </section>

      {/* Top freelancers */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <p className="text-xs font-extrabold tracking-widest text-[#c4552d] uppercase">Earned on SkillSwap</p>
        <h2 className="mt-1 font-display text-3xl font-bold text-[#173f35]">Top freelancers</h2>
        <p className="mt-2 max-w-2xl text-sm text-stone-600">Best freelancers by completed, client-approved work, star rating and finished jobs.</p>
        {loading ? <Loading text="Loading freelancers..." /> : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {freelancers.map((freelancer, index) => (
              <article key={freelancer.id} className="relative rounded-2xl border border-[#e3d9c6] bg-white p-5">
                <span className="absolute top-4 right-5 font-display text-2xl font-bold text-[#e3d9c6]">#{index + 1}</span>
                <div className="flex items-center gap-3.5">
                  <Avatar name={freelancer.name} photoURL={freelancer.photoURL} size="lg" />
                  <div>
                    <h3 className="font-display text-lg leading-tight font-bold text-[#173f35]">{freelancer.name}</h3>
                    <p className="mt-0.5 flex items-center gap-1 text-xs font-bold text-[#8a5a12]">
                      <Star size={13} fill="currentColor" /> {freelancer.rating ? freelancer.rating.toFixed(1) : "New"} · {freelancer.finishedJobs} finished job(s)
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-stone-500">{taka(freelancer.totalEarnings)} earned{freelancer.hourlyRate ? ` · $${freelancer.hourlyRate}/hr` : ""}</p>
                  </div>
                </div>
                <Link href={`/freelancers/${freelancer.id}`} className="mt-3 inline-block text-sm font-bold text-[#2e6b57] hover:underline">View profile</Link>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {(freelancer.skills || []).map((skill) => (
                    <span key={skill} className="rounded-full bg-[#f3ecdc] px-2.5 py-1 text-xs font-bold text-[#173f35]">{skill}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-7xl px-4 pb-6 sm:px-6">
        <div className="rounded-3xl bg-[#173f35] px-6 py-12 text-white sm:px-10">
          <p className="text-xs font-extrabold tracking-widest text-[#f2b33d] uppercase">How it works</p>
          <h2 className="mt-1 font-display text-3xl font-bold">Three steps, no confusion</h2>
          <div className="mt-9 grid gap-8 md:grid-cols-3">
            {[
              { icon: ClipboardList, title: "Post a Task", text: "Write what you need, set the budget and deadline. Your task appears on the board right away." },
              { icon: Send, title: "Get Proposals", text: "Freelancers reply with their price, how many days they need, and why they fit the work." },
              { icon: BadgeCheck, title: "Hire and Pay", text: "Pay through Stripe Checkout, receive the submission, approve it — and the freelancer gets paid." },
            ].map((step) => (
              <div key={step.title}>
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f2b33d] text-[#173f35]">
                  <step.icon size={22} />
                </span>
                <h3 className="mt-4 font-display text-xl font-bold">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#c9d4cd]">{step.text}</p>
              </div>
            ))}
          </div>
          <Link href="/register" className={`${amberBtn} mt-10`}>Create your account <ArrowRight size={16} /></Link>
        </div>
      </section>
    </main>
  );
}
