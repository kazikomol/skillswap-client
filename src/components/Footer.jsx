"use client";

import Link from "next/link";
import { ArrowLeftRight, ShieldCheck, Wallet, MessageSquareText, Mail } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Footer() {
  const { user } = useAuth();
  return (
    <footer className="mt-20 bg-[#0f2d26] text-[#e9e2d0]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f2b33d] text-[#173f35]">
              <ArrowLeftRight size={20} strokeWidth={2.6} />
            </span>
            <span className="font-display text-[22px] font-bold text-white">
              Skill<span className="text-[#f2b33d]">Swap</span>
            </span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#c9c0aa]">
            Small tasks, honest budgets. Clients post the work, freelancers send proposals,
            and payment is released only after the client approves the submitted work.
          </p>
          <p className="mt-4 flex items-center gap-2 text-sm font-semibold">
            <Mail size={16} className="text-[#f2b33d]" />
            <a href="mailto:support@skillswap.local" className="hover:text-[#f2b33d]">support@skillswap.local</a>
          </p>
          <div className="mt-4 flex gap-2.5">
            <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="SkillSwap on X"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-white transition hover:bg-[#f2b33d] hover:text-[#173f35]">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93Zm-1.29 19.5h2.04L6.49 3.24H4.3l13.31 17.41Z"/></svg>
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="SkillSwap on Facebook"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition hover:bg-[#f2b33d] hover:text-[#173f35]"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.7c0-.9.3-1.6 1.7-1.6h1.5V4.2c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.7H7.8V14h2.7v8h3Z"/></svg></a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="SkillSwap on Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition hover:bg-[#f2b33d] hover:text-[#173f35]"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="0.6" fill="currentColor"/></svg></a>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-extrabold tracking-wide text-white uppercase">Explore</h4>
          <ul className="mt-4 space-y-2.5 text-sm font-semibold">
            <li><Link className="hover:text-[#f2b33d]" href="/">Home</Link></li>
            <li><Link className="hover:text-[#f2b33d]" href="/browse-tasks">Browse Tasks</Link></li>
            <li><Link className="hover:text-[#f2b33d]" href="/browse-freelancers">Browse Freelancers</Link></li>
            {user ? (<>
              <li><Link className="hover:text-[#f2b33d]" href={`/dashboard/${user.role}`}>Dashboard</Link></li>
              <li><Link className="hover:text-[#f2b33d]" href="/profile">Profile</Link></li>
            </>) : (<>
              <li><Link className="hover:text-[#f2b33d]" href="/register">Create an account</Link></li>
              <li><Link className="hover:text-[#f2b33d]" href="/login">Login</Link></li>
            </>)}
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-extrabold tracking-wide text-white uppercase">How payment works</h4>
          <ul className="mt-4 space-y-3 text-sm text-[#c9c0aa]">
            <li className="flex gap-2.5"><MessageSquareText size={17} className="mt-0.5 shrink-0 text-[#f2b33d]" /> Client accepts a proposal first.</li>
            <li className="flex gap-2.5"><Wallet size={17} className="mt-0.5 shrink-0 text-[#f2b33d]" /> Payment is completed through Stripe Checkout.</li>
            <li className="flex gap-2.5"><ShieldCheck size={17} className="mt-0.5 shrink-0 text-[#f2b33d]" /> Earnings are released after work approval.</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-5 text-xs font-semibold text-[#a99f86] sm:px-6">
          <p>© {new Date().getFullYear()} SkillSwap. Built with Next.js, Node.js and MongoDB.</p>
          <p>Design · Writing · Development · Marketing · Other</p>
        </div>
      </div>
    </footer>
  );
}
