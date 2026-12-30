"use client";

import Link from "next/link";
import { ArrowLeftRight, ShieldCheck, Wallet, MessageSquareText } from "lucide-react";

export default function Footer() {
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
        </div>
        <div>
          <h4 className="text-sm font-extrabold tracking-wide text-white uppercase">Explore</h4>
          <ul className="mt-4 space-y-2.5 text-sm font-semibold">
            <li><Link className="hover:text-[#f2b33d]" href="/">Home</Link></li>
            <li><Link className="hover:text-[#f2b33d]" href="/browse-tasks">Browse Tasks</Link></li>
            <li><Link className="hover:text-[#f2b33d]" href="/register">Create an account</Link></li>
            <li><Link className="hover:text-[#f2b33d]" href="/login">Login</Link></li>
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
          <p>Development · Design · Writing · Marketing · Video Editing · Data Entry</p>
        </div>
      </div>
    </footer>
  );
}
