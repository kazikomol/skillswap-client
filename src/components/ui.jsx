"use client";

import { useEffect } from "react";
import { Inbox } from "lucide-react";
import { Avatar as HeroAvatar, Card, Chip, Spinner } from "@heroui/react";

export function useTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | SkillSwap` : "SkillSwap — Freelance Micro-Task Platform";
  }, [title]);
}

const AVATAR_COLOURS = ["bg-[#173f35]", "bg-[#c4552d]", "bg-[#2e6b57]", "bg-[#8a5a12]", "bg-[#4a3f7a]", "bg-[#7a2e4a]"];

export function Avatar({ name = "?", photoURL, size = "md" }) {
  const sizes = { sm: "h-8 w-8 text-xs", md: "h-11 w-11 text-sm", lg: "h-14 w-14 text-lg" };
  const initials = name.split(" ").map((part) => part[0]).slice(0, 2).join("").toUpperCase();
  const colour = AVATAR_COLOURS[(name.charCodeAt(0) || 0) % AVATAR_COLOURS.length];
  return (
    <HeroAvatar className={`${sizes[size]} ${colour} shrink-0 font-bold text-white`}>
      {photoURL ? <HeroAvatar.Image src={photoURL} alt={name} className="object-cover" /> : null}
      <HeroAvatar.Fallback>{initials}</HeroAvatar.Fallback>
    </HeroAvatar>
  );
}

const STATUS_STYLES = {
  Open: "bg-emerald-100 text-emerald-900",
  "In Progress": "bg-amber-100 text-amber-900",
  Completed: "bg-[#173f35] text-white",
  Pending: "bg-amber-100 text-amber-900",
  Accepted: "bg-emerald-100 text-emerald-900",
  Rejected: "bg-red-100 text-red-800",
  Withdrawn: "bg-stone-200 text-stone-700",
  active: "bg-emerald-100 text-emerald-900",
  blocked: "bg-red-100 text-red-800",
  paid: "bg-amber-100 text-amber-900",
  released: "bg-emerald-100 text-emerald-900",
  pending: "bg-stone-200 text-stone-700",
};

export function StatusBadge({ status }) {
  return (
    <Chip size="sm" variant="soft" className={`font-bold capitalize ${STATUS_STYLES[status] || "bg-stone-200 text-stone-700"}`}>
      <Chip.Label>{status}</Chip.Label>
    </Chip>
  );
}

export function Loading({ text = "Loading..." }) {
  return (
    <div className="flex items-center justify-center gap-3 py-20 text-sm font-semibold text-stone-500">
      <Spinner size="sm" color="accent" />
      {text}
    </div>
  );
}

export function EmptyState({ title, message, action }) {
  return (
    <Card className="rounded-2xl border border-dashed border-[#d8cbb0] bg-white/60 px-6 py-14 text-center shadow-none">
      <Inbox className="mx-auto text-stone-400" size={34} />
      <h3 className="mt-3 font-display text-xl font-bold text-[#173f35]">{title}</h3>
      <p className="mx-auto mt-1 max-w-md text-sm text-stone-500">{message}</p>
      {action}
    </Card>
  );
}

export function StatCard({ label, value, icon: Icon, accent = false }) {
  return (
    <Card className={`rounded-2xl border p-5 shadow-none ${accent ? "border-[#173f35] bg-[#173f35] text-white" : "border-[#e3d9c6] bg-white"}`}>
      <div className="flex items-center justify-between">
        <p className={`text-xs font-bold tracking-wide uppercase ${accent ? "text-[#f2b33d]" : "text-stone-500"}`}>{label}</p>
        {Icon && <Icon size={18} className={accent ? "text-[#f2b33d]" : "text-[#2e6b57]"} />}
      </div>
      <p className="mt-2 font-display text-3xl font-bold">{value}</p>
    </Card>
  );
}

export const inputClass =
  "w-full rounded-xl border border-[#d8cbb0] bg-white px-3.5 py-2.5 text-sm text-[#1c2420] placeholder:text-stone-400";
export const labelClass = "mb-1.5 block text-sm font-bold text-[#173f35]";
export const primaryBtn =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-[#173f35] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#0f2d26] disabled:cursor-not-allowed disabled:opacity-60";
export const amberBtn =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-[#f2b33d] px-5 py-2.5 text-sm font-bold text-[#173f35] transition hover:bg-[#e5a62e] disabled:cursor-not-allowed disabled:opacity-60";
export const outlineBtn =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-[#173f35] px-5 py-2.5 text-sm font-bold text-[#173f35] transition hover:bg-[#173f35] hover:text-white disabled:cursor-not-allowed disabled:opacity-60";
