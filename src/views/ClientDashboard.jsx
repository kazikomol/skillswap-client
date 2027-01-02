"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  LayoutDashboard, ClipboardList, MessagesSquare, Wallet, Plus, Pencil,
  Trash2, Check, X, CreditCard, ExternalLink, BadgeCheck, Star,
} from "lucide-react";
import toast from "react-hot-toast";
import { api, taka, formatDate, CATEGORIES } from "../api";
import DashboardLayout from "../components/DashboardLayout";
import { Loading, EmptyState, StatCard, StatusBadge, inputClass, labelClass, primaryBtn, amberBtn, outlineBtn } from "../components/ui";

const TABS = [
  { key: "overview", label: "Overview", icon: LayoutDashboard },
  { key: "tasks", label: "My Tasks", icon: ClipboardList },
  { key: "proposals", label: "Proposals Received", icon: MessagesSquare },
  { key: "payments", label: "Payments", icon: Wallet },
];

const emptyForm = { title: "", category: "Development", description: "", budget: "", deadline: "", deliverables: "" };

export default function ClientDashboard() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [tab, setTabState] = useState(() => searchParams.get("tab") || "overview");
  const setTab = (key) => { setTabState(key); router.replace(`?tab=${key}`, { scroll: false }); };
  const [stats, setStats] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [proposals, setProposals] = useState([]);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [busy, setBusy] = useState(false);
  const [reviews, setReviews] = useState({});
  const params = searchParams;
  const clearParams = () => router.replace("/dashboard/client", { scroll: false });

  const load = useCallback(async () => {
    const [overview, myTasks, received, myPayments] = await Promise.all([
      api("/api/client/overview"), api("/api/client/tasks"),
      api("/api/client/proposals"), api("/api/client/payments"),
    ]);
    setStats(overview.stats);
    setTasks(myTasks.tasks);
    setProposals(received.proposals);
    setPayments(myPayments.payments);
  }, []);

  useEffect(() => {
    load().catch((err) => toast.error(err.message)).finally(() => setLoading(false));
  }, [load]);


  const run = async (action, successMessage) => {
    setBusy(true);
    try {
      const data = await action();
      toast.success(successMessage || data?.message || "Done.");
      await load();
      return data;
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm);
    setFormOpen(true);
  };

  const openEdit = (task) => {
    setEditing(task);
    setForm({
      title: task.title, category: task.category, description: task.description,
      budget: task.budget, deadline: task.deadline.slice(0, 10), deliverables: task.deliverables,
    });
    setFormOpen(true);
  };

  const submitTask = async (e) => {
    e.preventDefault();
    const body = { ...form, budget: Number(form.budget) };
    const result = await run(
      () => editing
        ? api(`/api/tasks/${editing.id}`, { method: "PUT", body })
        : api("/api/tasks", { method: "POST", body }),
      editing ? "Task updated." : "Task posted. Freelancers can send proposals now."
    );
    if (result) setFormOpen(false);
  };

  const payProposal = async (proposal) => {
    setBusy(true);
    try {
      const data = await api(`/api/payments/checkout/${proposal.id}`, { method: "POST" });
      window.location.href = data.checkoutUrl;
    } catch (err) {
      toast.error(err.message);
      setBusy(false);
    }
  };


  return (
    <DashboardLayout
      title="Client Dashboard"
      subtitle="Post tasks, choose a freelancer, pay, and approve the finished work."
      tabs={TABS} activeTab={tab} onTabChange={setTab}
    >
      {loading ? <Loading text="Loading your dashboard..." /> : (
        <>
          {tab === "overview" && stats && (
            <div>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard label="Total tasks" value={stats.totalTasks} icon={ClipboardList} />
                <StatCard label="Open tasks" value={stats.openTasks} icon={MessagesSquare} />
                <StatCard label="In progress" value={stats.inProgressTasks} icon={LayoutDashboard} />
                <StatCard label="Total spent (USD)" value={taka(stats.totalSpent)} icon={Wallet} accent />
              </div>
              <div className="mt-6 rounded-2xl border border-[#e3d9c6] bg-white p-6">
                <h3 className="font-display text-xl font-bold text-[#173f35]">What needs your attention?</h3>
                <ul className="mt-3 space-y-2 text-sm text-stone-600">
                  <li>{proposals.filter((p) => p.status === "Pending").length} proposal(s) waiting for your decision.</li>
                  <li>{proposals.filter((p) => p.status === "Accepted" && !p.paymentStatus).length} accepted proposal(s) waiting for payment.</li>
                  <li>{proposals.filter((p) => p.submission && !p.submission.approvedAt).length} submitted work(s) waiting for your approval.</li>
                </ul>
                <button onClick={openCreate} className={`${primaryBtn} mt-5`}><Plus size={16} /> Post a new task</button>
              </div>
            </div>
          )}

          {tab === "tasks" && (
            <div>
              <div className="mb-5 flex items-center justify-between gap-3">
                <h3 className="font-display text-2xl font-bold text-[#173f35]">My tasks</h3>
                <button onClick={openCreate} className={primaryBtn}><Plus size={16} /> New task</button>
              </div>
              {tasks.length === 0 ? (
                <EmptyState title="You have not posted a task yet" message="Post your first small task and freelancers will start sending proposals." />
              ) : (
                <div className="space-y-3">
                  {tasks.map((task) => (
                    <article key={task.id} className="rounded-2xl border border-[#e3d9c6] bg-white p-5">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-full bg-[#f3ecdc] px-2.5 py-0.5 text-xs font-bold text-[#173f35]">{task.category}</span>
                            <StatusBadge status={task.status} />
                            <span className="text-xs font-semibold text-stone-500">{task.proposalCount} proposal(s)</span>
                          </div>
                          <h4 className="mt-2 font-display text-lg font-bold text-[#173f35]">{task.title}</h4>
                          <p className="mt-1 text-sm font-semibold text-stone-500">
                            {taka(task.budget)} · Deadline {formatDate(task.deadline)}
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <button onClick={() => openEdit(task)} className="rounded-xl border border-[#d8cbb0] p-2.5 text-[#173f35] hover:border-[#173f35]" aria-label="Edit task">
                            <Pencil size={16} />
                          </button>
                          <button
                            disabled={busy}
                            onClick={() => {
                              if (window.confirm(`Delete "${task.title}"?`)) {
                                run(() => api(`/api/tasks/${task.id}`, { method: "DELETE" }));
                              }
                            }}
                            className="rounded-xl border border-red-200 p-2.5 text-red-700 hover:bg-red-50" aria-label="Delete task"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === "proposals" && (
            <div>
              <h3 className="mb-5 font-display text-2xl font-bold text-[#173f35]">Proposals received</h3>
              {proposals.length === 0 ? (
                <EmptyState title="No proposals yet" message="When a freelancer sends a proposal to one of your tasks, it will appear here." />
              ) : (
                <div className="space-y-3">
                  {proposals.map((proposal) => (
                    <article key={proposal.id} className="rounded-2xl border border-[#e3d9c6] bg-white p-5">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <p className="text-xs font-extrabold tracking-wide text-stone-400 uppercase">{proposal.taskTitle}</p>
                          <h4 className="mt-1 font-display text-lg font-bold text-[#173f35]">{proposal.freelancerName}</h4>
                          <p className="mt-0.5 text-xs font-semibold text-stone-500">{(proposal.freelancerSkills || []).join(" · ")}</p>
                        </div>
                        <StatusBadge status={proposal.status} />
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-stone-600">“{proposal.coverNote}”</p>
                      <p className="mt-3 text-sm font-bold text-[#173f35]">
                        {taka(proposal.proposedBudget)} · {proposal.estimatedDays} day(s)
                        {proposal.paymentStatus && <span className="ml-2"><StatusBadge status={proposal.paymentStatus} /></span>}
                      </p>

                      {proposal.submission && (
                        <div className="mt-4 rounded-xl bg-[#f3ecdc] p-4 text-sm">
                          <p className="font-extrabold text-[#173f35]">Submitted work</p>
                          <p className="mt-1 text-stone-600">{proposal.submission.message}</p>
                          <a href={proposal.submission.link} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1.5 font-bold text-[#2e6b57] hover:underline">
                            Open submission <ExternalLink size={14} />
                          </a>
                          {proposal.submission.approvedAt
                            ? (<>
                                <p className="mt-2 flex items-center gap-1.5 font-bold text-[#173f35]"><BadgeCheck size={16} /> Approved — payment released.</p>
                                {proposal.hasReview ? (
                                  <p className="mt-2 flex items-center gap-1.5 text-sm font-bold text-[#8a5a12]"><Star size={15} fill="currentColor" /> You reviewed this freelancer.</p>
                                ) : (
                                  <form className="mt-4 border-t border-dashed border-[#d8cbb0] pt-4" onSubmit={(e) => {
                                    e.preventDefault();
                                    const review = reviews[proposal.taskId] || { rating: 5, comment: "" };
                                    run(() => api(`/api/tasks/${proposal.taskId}/reviews`, { method: "POST", body: review }));
                                  }}>
                                    <p className="font-extrabold text-[#173f35]">Rate {proposal.freelancerName}</p>
                                    <div className="mt-2 flex gap-1" role="radiogroup" aria-label="Star rating">
                                      {[1,2,3,4,5].map((star) => (
                                        <button key={star} type="button" aria-label={`${star} star`}
                                          onClick={() => setReviews({ ...reviews, [proposal.taskId]: { ...(reviews[proposal.taskId] || { rating: 5, comment: "" }), rating: star } })}
                                          className="text-[#c4552d]">
                                          <Star size={22} fill={star <= (reviews[proposal.taskId]?.rating || 5) ? "currentColor" : "none"} className={star <= (reviews[proposal.taskId]?.rating || 5) ? "" : "text-stone-300"} />
                                        </button>
                                      ))}
                                    </div>
                                    <textarea required minLength="5" rows="2" placeholder="Short review: how was the work?"
                                      value={reviews[proposal.taskId]?.comment || ""}
                                      onChange={(e) => setReviews({ ...reviews, [proposal.taskId]: { ...(reviews[proposal.taskId] || { rating: 5 }), comment: e.target.value } })}
                                      className={`${inputClass} mt-3`} />
                                    <button disabled={busy} className={`${primaryBtn} mt-3`}>Save review</button>
                                  </form>
                                )}
                              </>)
                            : (
                              <button disabled={busy} onClick={() => run(() => api(`/api/client/tasks/${proposal.taskId}/approve`, { method: "POST" }))}
                                className={`${primaryBtn} mt-3`}>
                                <BadgeCheck size={16} /> Approve work and release payment
                              </button>
                            )}
                        </div>
                      )}

                      <div className="mt-4 flex flex-wrap gap-2">
                        {proposal.status === "Pending" && (
                          <>
                            <button disabled={busy} onClick={async () => {
                              const result = await run(() => api(`/api/proposals/${proposal.id}/accept`, { method: "PATCH" }));
                              if (result) payProposal(proposal);
                            }} className={primaryBtn}>
                              <Check size={15} /> Accept and pay
                            </button>
                            <button disabled={busy} onClick={() => run(() => api(`/api/proposals/${proposal.id}/reject`, { method: "PATCH" }))} className={outlineBtn}>
                              <X size={15} /> Reject
                            </button>
                          </>
                        )}
                        {proposal.status === "Accepted" && !proposal.paymentStatus && (
                          <button disabled={busy} onClick={() => payProposal(proposal)} className={amberBtn}>
                            <CreditCard size={16} /> Pay {taka(proposal.proposedBudget)} to start work
                          </button>
                        )}
                        {proposal.status === "Accepted" && proposal.paymentStatus === "paid" && !proposal.submission && (
                          <p className="text-sm font-semibold text-stone-500">Payment done. The freelancer is working on it now.</p>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === "payments" && (
            <div>
              <h3 className="mb-5 font-display text-2xl font-bold text-[#173f35]">Payment history</h3>
              {payments.length === 0 ? (
                <EmptyState title="No payments yet" message="After you accept a proposal and pay, the transaction will be recorded here." />
              ) : (
                <div className="overflow-x-auto rounded-2xl border border-[#e3d9c6] bg-white">
                  <table className="w-full min-w-[560px] text-left text-sm">
                    <thead className="bg-[#f3ecdc] text-xs tracking-wide text-[#173f35] uppercase">
                      <tr><th className="px-5 py-3.5">Task</th><th className="px-5 py-3.5">Date</th><th className="px-5 py-3.5">Method</th><th className="px-5 py-3.5">Status</th><th className="px-5 py-3.5 text-right">Amount</th></tr>
                    </thead>
                    <tbody>
                      {payments.map((payment) => (
                        <tr key={payment.id} className="border-t border-[#f3ecdc]">
                          <td className="px-5 py-3.5 font-semibold text-[#173f35]">{payment.taskTitle}</td>
                          <td className="px-5 py-3.5 text-stone-500">{formatDate(payment.createdAt)}</td>
                          <td className="px-5 py-3.5 text-stone-500 capitalize">{payment.mode === "local-test" ? "Local test" : payment.mode}</td>
                          <td className="px-5 py-3.5"><StatusBadge status={payment.status} /></td>
                          <td className="px-5 py-3.5 text-right font-extrabold text-[#173f35]">{taka(payment.amount)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </>
      )}

      {formOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4" role="dialog" aria-modal="true">
          <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-white p-6 sm:rounded-3xl sm:p-8">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-2xl font-bold text-[#173f35]">{editing ? "Edit task" : "Post a new task"}</h3>
              <button onClick={() => setFormOpen(false)} className="rounded-full border border-[#e3d9c6] p-2 text-stone-500" aria-label="Close">
                <X size={17} />
              </button>
            </div>
            <form onSubmit={submitTask} className="mt-6 space-y-4">
              <div>
                <label className={labelClass} htmlFor="title">Task title</label>
                <input id="title" required minLength="8" value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="Example: Logo for a clothing page in Dhaka" className={inputClass} />
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className={labelClass} htmlFor="category">Category</label>
                  <select id="category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className={inputClass}>
                    {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className={labelClass} htmlFor="budget">Budget (USD)</label>
                  <input id="budget" type="number" min="5" required value={form.budget}
                    onChange={(e) => setForm({ ...form, budget: e.target.value })} placeholder="50" className={inputClass} />
                </div>
                <div>
                  <label className={labelClass} htmlFor="deadline">Deadline</label>
                  <input id="deadline" type="date" required value={form.deadline}
                    onChange={(e) => setForm({ ...form, deadline: e.target.value })} className={inputClass} />
                </div>
              </div>
              <div>
                <label className={labelClass} htmlFor="description">Description</label>
                <textarea id="description" rows="4" required minLength="30" value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Explain the work, who it is for, and anything the freelancer must know before pricing it."
                  className={inputClass} />
              </div>
              <div>
                <label className={labelClass} htmlFor="deliverables">Deliverables</label>
                <input id="deliverables" required value={form.deliverables}
                  onChange={(e) => setForm({ ...form, deliverables: e.target.value })}
                  placeholder="Example: Final logo in PNG, SVG and PDF" className={inputClass} />
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                <button disabled={busy} className={primaryBtn}>{busy ? "Saving..." : editing ? "Save changes" : "Post task"}</button>
                <button type="button" onClick={() => setFormOpen(false)} className={outlineBtn}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
