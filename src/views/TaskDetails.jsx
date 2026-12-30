"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import { CalendarDays, CircleDollarSign, UserRound, FileCheck2, MessagesSquare, ArrowLeft } from "lucide-react";
import toast from "react-hot-toast";
import { api, taka, formatDate, daysLeft } from "../api";
import { useAuth } from "../context/AuthContext";
import { Loading, StatusBadge, useTitle, inputClass, labelClass, primaryBtn } from "../components/ui";

export default function TaskDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const router = useRouter();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [form, setForm] = useState({ proposedBudget: "", estimatedDays: "", coverNote: "" });
  useTitle(task ? task.title : "Task Details");

  useEffect(() => {
    api(`/api/tasks/${id}`)
      .then((data) => setTask(data.task))
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <main className="mx-auto max-w-5xl px-4 py-10"><Loading text="Loading task..." /></main>;
  if (!task) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-bold text-[#173f35]">This task is not available</h1>
        <p className="mt-2 text-sm text-stone-500">It may have been deleted by the client or the admin.</p>
        <Link href="/browse-tasks" className={`${primaryBtn} mt-6`}>Back to browse tasks</Link>
      </main>
    );
  }

  const isOwnTask = user && user.id === task.clientId;
  const canPropose = user?.role === "freelancer" && !isOwnTask && task.status === "Open";

  const submitProposal = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      await api(`/api/tasks/${task.id}/proposals`, {
        method: "POST",
        body: {
          proposedBudget: Number(form.proposedBudget),
          estimatedDays: Number(form.estimatedDays),
          coverNote: form.coverNote,
        },
      });
      toast.success("Proposal sent. The client got a notification.");
      router.push("/dashboard/freelancer");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Link href="/browse-tasks" className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2e6b57] hover:underline">
        <ArrowLeft size={15} /> Back to all tasks
      </Link>

      <div className="mt-5 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <article className="rounded-3xl border border-[#e3d9c6] bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#173f35] px-3 py-1 text-xs font-bold text-white">{task.category}</span>
            <StatusBadge status={task.status} />
            <span className="text-xs font-bold text-[#c4552d]">{daysLeft(task.deadline)}</span>
          </div>
          <h1 className="mt-4 font-display text-3xl leading-tight font-bold text-[#173f35] sm:text-4xl">{task.title}</h1>
          <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-stone-500">
            <UserRound size={16} /> Posted by {task.clientName}
          </p>

          <h2 className="mt-8 text-sm font-extrabold tracking-wide text-[#173f35] uppercase">About this task</h2>
          <p className="mt-2 leading-relaxed whitespace-pre-line text-stone-700">{task.description}</p>

          <h2 className="mt-8 text-sm font-extrabold tracking-wide text-[#173f35] uppercase">What you must deliver</h2>
          <div className="mt-2 flex gap-3 rounded-2xl bg-[#f3ecdc] p-4 text-sm leading-relaxed text-[#173f35]">
            <FileCheck2 size={19} className="mt-0.5 shrink-0" />
            <p>{task.deliverables}</p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 border-t border-dashed border-[#e3d9c6] pt-6 sm:grid-cols-3">
            <div>
              <p className="flex items-center gap-1.5 text-xs font-bold text-stone-400 uppercase"><CircleDollarSign size={14} /> Budget</p>
              <p className="mt-1 font-display text-2xl font-bold text-[#173f35]">{taka(task.budget)}</p>
            </div>
            <div>
              <p className="flex items-center gap-1.5 text-xs font-bold text-stone-400 uppercase"><CalendarDays size={14} /> Deadline</p>
              <p className="mt-1.5 font-bold text-[#173f35]">{formatDate(task.deadline)}</p>
            </div>
            <div>
              <p className="flex items-center gap-1.5 text-xs font-bold text-stone-400 uppercase"><MessagesSquare size={14} /> Proposals</p>
              <p className="mt-1.5 font-bold text-[#173f35]">{task.proposalCount} received</p>
            </div>
          </div>
        </article>

        <aside className="h-fit rounded-3xl border border-[#173f35] bg-white p-6 lg:sticky lg:top-24">
          <h2 className="font-display text-2xl font-bold text-[#173f35]">Send a proposal</h2>
          {isOwnTask ? (
            <p className="mt-3 rounded-xl bg-[#f3ecdc] p-4 text-sm leading-relaxed text-[#173f35]">
              This is your own task, so you cannot send a proposal to it. Check proposals from your client dashboard.
            </p>
          ) : user?.role === "client" ? (
            <p className="mt-3 rounded-xl bg-[#f3ecdc] p-4 text-sm leading-relaxed text-[#173f35]">
              You are logged in as a client. Only freelancer accounts can send proposals.
            </p>
          ) : user?.role === "admin" ? (
            <p className="mt-3 rounded-xl bg-[#f3ecdc] p-4 text-sm leading-relaxed text-[#173f35]">
              You are viewing this task as admin. Proposals are sent by freelancer accounts.
            </p>
          ) : task.status !== "Open" ? (
            <p className="mt-3 rounded-xl bg-[#f3ecdc] p-4 text-sm leading-relaxed text-[#173f35]">
              This task is {task.status.toLowerCase()}, so new proposals are closed.
            </p>
          ) : (
            <form onSubmit={submitProposal} className="mt-5 space-y-4">
              <div>
                <label className={labelClass} htmlFor="proposedBudget">Your price (৳)</label>
                <input id="proposedBudget" type="number" min="100" required value={form.proposedBudget}
                  onChange={(e) => setForm({ ...form, proposedBudget: e.target.value })}
                  placeholder={`Client budget is ${taka(task.budget)}`} className={inputClass} />
              </div>
              <div>
                <label className={labelClass} htmlFor="estimatedDays">Days you need</label>
                <input id="estimatedDays" type="number" min="1" required value={form.estimatedDays}
                  onChange={(e) => setForm({ ...form, estimatedDays: e.target.value })}
                  placeholder="Example: 4" className={inputClass} />
              </div>
              <div>
                <label className={labelClass} htmlFor="coverNote">Cover note</label>
                <textarea id="coverNote" rows="5" required minLength="20" value={form.coverNote}
                  onChange={(e) => setForm({ ...form, coverNote: e.target.value })}
                  placeholder="Tell the client about similar work you have done and how you will finish this task."
                  className={inputClass} />
                <p className="mt-1 text-xs text-stone-400">At least 20 characters. Specific notes get picked more often.</p>
              </div>
              <button disabled={sending} className={`${primaryBtn} w-full`}>
                {sending ? "Sending..." : "Submit proposal"}
              </button>
            </form>
          )}
        </aside>
      </div>
    </main>
  );
}
