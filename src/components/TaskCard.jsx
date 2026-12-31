"use client";

import Link from "next/link";
import { CalendarDays, ArrowRight, UserRound } from "lucide-react";
import { Card, Chip } from "@heroui/react";
import { taka, formatDate, daysLeft } from "../api";

const CATEGORY_COLOURS = {
  Development: "bg-[#173f35] text-white",
  Design: "bg-[#c4552d] text-white",
  Writing: "bg-[#8a5a12] text-white",
  Marketing: "bg-[#4a3f7a] text-white",
  Other: "bg-[#2e6b57] text-white",
};

export default function TaskCard({ task }) {
  return (
    <Card className="flex h-full flex-col rounded-2xl border border-[#e3d9c6] bg-white p-5 shadow-none transition hover:-translate-y-0.5 hover:border-[#173f35] hover:shadow-[0_10px_30px_-15px_rgba(23,63,53,0.45)]">
      <div className="flex items-center justify-between gap-2">
        <Chip size="sm" className={`font-bold ${CATEGORY_COLOURS[task.category] || "bg-stone-200"}`}>
          <Chip.Label>{task.category}</Chip.Label>
        </Chip>
        <span className="text-xs font-semibold text-stone-500">{daysLeft(task.deadline)}</span>
      </div>
      <h3 className="mt-3 line-clamp-2 font-display text-lg leading-snug font-bold text-[#173f35]">{task.title}</h3>
      <p className="mt-2 line-clamp-2 text-sm text-stone-500">{task.description}</p>
      <p className="mt-3 flex items-center gap-1.5 text-xs font-bold text-stone-500"><UserRound size={14} /> {task.clientName}</p>
      <div className="mt-4 flex items-end justify-between border-t border-dashed border-[#e3d9c6] pt-4">
        <div>
          <p className="text-[11px] font-bold tracking-wide text-stone-400 uppercase">Budget (USD)</p>
          <p className="text-lg font-extrabold text-[#173f35]">{taka(task.budget)}</p>
        </div>
        <p className="flex items-center gap-1 text-xs font-semibold text-stone-500">
          <CalendarDays size={14} /> {formatDate(task.deadline)}
        </p>
      </div>
      <Link
        href={`/tasks/${task.id}`}
        className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-[#f3ecdc] px-4 py-2.5 text-sm font-bold text-[#173f35] transition hover:bg-[#f2b33d]"
      >
        View Details <ArrowRight size={16} />
      </Link>
    </Card>
  );
}