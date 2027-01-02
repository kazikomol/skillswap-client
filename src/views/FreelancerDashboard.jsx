"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { LayoutDashboard, Send, Hammer, Wallet, ExternalLink, X } from "lucide-react";
import toast from "react-hot-toast";
import { api, taka, formatDate } from "../api";
import DashboardLayout from "../components/DashboardLayout";
import { Loading, EmptyState, StatCard, StatusBadge, inputClass, labelClass, primaryBtn, outlineBtn } from "../components/ui";

const TABS = [
  { key: "overview", label: "Overview", icon: LayoutDashboard },
  { key: "proposals", label: "My Proposals", icon: Send },
  { key: "projects", label: "Active Projects", icon: Hammer },
  { key: "earnings", label: "Earnings", icon: Wallet },
];

export default function FreelancerDashboard() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [tab, setTabState] = useState(() => searchParams.get("tab") || "overview");
  const setTab = (key) => { setTabState(key); router.replace(`?tab=${key}`, { scroll: false }); };
  const [stats, setStats] = useState(null);
  const [proposals, setProposals] = useState([]);
  const [projects, setProjects] = useState([]);
  const [completedProjects, setCompletedProjects] = useState([]);
  const [deliverableFor, setDeliverableFor] = useState(null);
  const [earnings, setEarnings] = useState({ payments: [], totalEarnings: 0 });
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [submissions, setSubmissions] = useState({});

  const load = useCallback(async () => {
    const [overview, myProposals, active, myEarnings] = await Promise.all([
      api("/api/freelancer/overview"), api("/api/freelancer/proposals?freelancerEmail=mine"),
      api("/api/freelancer/active-projects"), api("/api/freelancer/earnings"),
    ]);
    setStats(overview.stats);
    setProposals(myProposals.proposals);
    setProjects(active.projects);
    setCompletedProjects(active.completedProjects || []);
    setEarnings(myEarnings);
  }, []);

  useEffect(() => {
    load().catch((err) => toast.error(err.message)).finally(() => setLoading(false));
  }, [load]);

  const withdraw = async (proposal) => {
    setBusy(true);
    try {
      const data = await api(`/api/proposals/${proposal.id}/withdraw`, { method: "PATCH" });
      toast.success(data.message);
      await load();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  const submitWork = async (e, project) => {
    e.preventDefault();
    const form = submissions[project.task.id] || {};
    setBusy(true);
    try {
      const data = await api(`/api/freelancer/tasks/${project.task.id}/submit`, {
        method: "POST", body: { link: form.link, message: form.message },
      });
      toast.success(data.message);
      await load();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <DashboardLayout
      title="Freelancer Dashboard"
      subtitle="Track your proposals, finish active work, and watch your earnings grow."
      tabs={TABS} activeTab={tab} onTabChange={setTab}
    >
      {loading ? <Loading text="Loading your dashboard..." /> : (
        <>
          {tab === "overview" && stats && (
            <div>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard label="Total proposals" value={stats.totalProposals} icon={Send} />
                <StatCard label="Pending" value={stats.pendingProposals} icon={LayoutDashboard} />
                <StatCard label="Accepted" value={stats.acceptedProposals} icon={Hammer} />
                <StatCard label="Total earnings (USD)" value={taka(stats.totalEarnings)} icon={Wallet} accent />
              </div>
              <div className="mt-6 rounded-2xl border border-[#e3d9c6] bg-white p-6">
                <h3 className="font-display text-xl font-bold text-[#173f35]">Keep the board moving</h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-stone-600">
                  You have {projects.length} active project(s). New tasks are posted by clients
                  every week — a short, specific proposal usually beats a long generic one.
                </p>
                <Link href="/browse-tasks" className={`${primaryBtn} mt-5`}>Find your next task</Link>
              </div>
            </div>
          )}

          {tab === "proposals" && (
            <div>
              <h3 className="mb-5 font-display text-2xl font-bold text-[#173f35]">My proposals</h3>
              {proposals.length === 0 ? (
                <EmptyState
                  title="You have not sent a proposal yet"
                  message="Browse open tasks and send your first proposal with your price and delivery time."
                  action={<Link href="/browse-tasks" className={`${primaryBtn} mt-5`}>Browse tasks</Link>}
                />
              ) : (
                <div className="overflow-x-auto rounded-2xl border border-[#e3d9c6] bg-white">
                  <table className="w-full min-w-[640px] text-left text-sm">
                    <thead className="bg-[#f3ecdc] text-xs tracking-wide text-[#173f35] uppercase">
                      <tr>
                        <th className="px-5 py-3.5">Task Title</th><th className="px-5 py-3.5">Budget Bid</th><th className="px-5 py-3.5">Date Sent</th>
                        <th className="px-5 py-3.5">Days</th><th className="px-5 py-3.5">Status</th><th className="px-5 py-3.5" />
                      </tr>
                    </thead>
                    <tbody>
                      {proposals.map((proposal) => (
                        <tr key={proposal.id} className="border-t border-[#f3ecdc]">
                          <td className="px-5 py-3.5 font-semibold text-[#173f35]">{proposal.taskTitle}</td>
                          <td className="px-5 py-3.5 font-bold">{taka(proposal.proposedBudget)}</td>
                          <td className="px-5 py-3.5 text-stone-500">{formatDate(proposal.createdAt)}</td><td className="px-5 py-3.5 text-stone-500">{proposal.estimatedDays} day(s)</td>
                          <td className="px-5 py-3.5"><StatusBadge status={proposal.status} /></td>
                          <td className="px-5 py-3.5 text-right">
                            {proposal.status === "Pending" && (
                              <button disabled={busy} onClick={() => withdraw(proposal)}
                                className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-bold text-red-700 hover:bg-red-50">
                                Withdraw
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {tab === "projects" && (
            <div>
              <h3 className="mb-5 font-display text-2xl font-bold text-[#173f35]">Active projects</h3>
              {projects.length === 0 ? (
                <EmptyState title="No active project right now" message="When a client accepts your proposal, the task will move here so you can submit the finished work." />
              ) : (
                <div className="space-y-4">
                  {projects.map((project) => {
                    const { task } = project;
                    const form = submissions[task.id] || { link: "", message: "" };
                    return (
                      <article key={project.proposalId} className="rounded-2xl border border-[#e3d9c6] bg-white p-5 sm:p-6">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <p className="text-xs font-extrabold tracking-wide text-stone-400 uppercase">{task.category} · for {task.clientName}</p>
                            <h4 className="mt-1 font-display text-xl font-bold text-[#173f35]">{task.title}</h4>
                            <p className="mt-1 text-sm font-semibold text-stone-500">
                              {taka(project.proposedBudget)} · Deadline {formatDate(task.deadline)}
                            </p>
                          </div>
                          {project.paymentStatus
                            ? <StatusBadge status={project.paymentStatus} />
                            : <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-900">Waiting for client payment</span>}
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-stone-600">{task.deliverables}</p>

                        {task.submission ? (
                          <div className="mt-4 rounded-xl bg-[#f3ecdc] p-4 text-sm">
                            <p className="font-extrabold text-[#173f35]">
                              {task.submission.approvedAt ? "Approved by the client" : "Submitted — waiting for client review"}
                            </p>
                            <p className="mt-1 text-stone-600">{task.submission.message}</p>
                            <a href={task.submission.link} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1.5 font-bold text-[#2e6b57] hover:underline">
                              Your submission link <ExternalLink size={14} />
                            </a>
                          </div>
                        ) : project.paymentStatus === "paid" ? (
                          <button onClick={() => setDeliverableFor(project)} className={`${primaryBtn} mt-5`}>
                            Submit Deliverable
                          </button>
                        ) : (
                          <p className="mt-4 rounded-xl bg-amber-50 p-4 text-sm font-semibold text-amber-900">
                            The client accepted your proposal but has not completed payment yet.
                            Start after payment is confirmed — you will get a notification.
                          </p>
                        )}
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {tab === "projects" && completedProjects.length > 0 && (
            <div className="mt-10">
              <h3 className="mb-5 font-display text-2xl font-bold text-[#173f35]">Completed projects</h3>
              <div className="space-y-3">
                {completedProjects.map((project) => (
                  <article key={project.proposalId} className="rounded-2xl border border-[#e3d9c6] bg-white p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h4 className="font-display text-lg font-bold text-[#173f35]">{project.task.title}</h4>
                        <p className="mt-0.5 text-sm font-semibold text-stone-500">for {project.task.clientName} · {taka(project.proposedBudget)}</p>
                      </div>
                      <StatusBadge status={project.task.status} />
                    </div>
                    {(project.task.deliverable_url || project.task.submission?.link) && (
                      <a href={project.task.deliverable_url || project.task.submission.link} target="_blank" rel="noreferrer"
                        className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-[#2e6b57] hover:underline">
                        Deliverable link <ExternalLink size={14} />
                      </a>
                    )}
                  </article>
                ))}
              </div>
            </div>
          )}

          {tab === "earnings" && (
            <div>
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-display text-2xl font-bold text-[#173f35]">Earnings history</h3>
                <p className="rounded-xl bg-[#173f35] px-4 py-2.5 text-sm font-bold text-white">
                  Released total: <span className="text-[#f2b33d]">{taka(earnings.totalEarnings)}</span>
                </p>
              </div>
              {earnings.payments.length === 0 ? (
                <EmptyState title="No earnings yet" message="Finish an active project and get the client's approval — the payment will be released here." />
              ) : (
                <div className="overflow-x-auto rounded-2xl border border-[#e3d9c6] bg-white">
                  <table className="w-full min-w-[560px] text-left text-sm">
                    <thead className="bg-[#f3ecdc] text-xs tracking-wide text-[#173f35] uppercase">
                      <tr><th className="px-5 py-3.5">Task Title</th><th className="px-5 py-3.5">Client Name</th><th className="px-5 py-3.5">Date</th><th className="px-5 py-3.5">Status</th><th className="px-5 py-3.5 text-right">Amount Made</th></tr>
                    </thead>
                    <tbody>
                      {earnings.payments.map((payment) => (
                        <tr key={payment.id} className="border-t border-[#f3ecdc]">
                          <td className="px-5 py-3.5 font-semibold text-[#173f35]">{payment.taskTitle}</td>
                          <td className="px-5 py-3.5 font-semibold">{payment.clientName}</td><td className="px-5 py-3.5 text-stone-500">{payment.status === "released" ? formatDate(payment.completionDate || payment.releasedAt || payment.createdAt) : "Waiting for approval"}</td>
                          <td className="px-5 py-3.5"><StatusBadge status={payment.status === "paid" ? "held" : payment.status} /></td>
                          <td className="px-5 py-3.5 text-right font-extrabold text-[#173f35]">{taka(payment.amount)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              <p className="mt-4 text-xs font-semibold text-stone-400">
                “Held” means the client paid and the money is held until approval. “Released” means it is counted in your earnings.
              </p>
            </div>
          )}
        </>
      )}
      {deliverableFor && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 sm:items-center sm:p-4" role="dialog" aria-modal="true">
          <div className="w-full max-w-lg rounded-t-3xl bg-white p-6 sm:rounded-3xl sm:p-8">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-2xl font-bold text-[#173f35]">Submit deliverable</h3>
              <button onClick={() => setDeliverableFor(null)} className="rounded-full border border-[#e3d9c6] p-2 text-stone-500" aria-label="Close"><X size={17} /></button>
            </div>
            <p className="mt-1 text-sm text-stone-500">{deliverableFor.task.title}</p>
            <form className="mt-5 space-y-4" onSubmit={async (e) => {
              await submitWork(e, deliverableFor);
              setDeliverableFor(null);
            }}>
              <div>
                <label className={labelClass} htmlFor="deliverable-url">Deliverable URL</label>
                <input id="deliverable-url" type="url" required
                  value={(submissions[deliverableFor.task.id] || {}).link || ""}
                  onChange={(e) => setSubmissions({ ...submissions, [deliverableFor.task.id]: { ...(submissions[deliverableFor.task.id] || {}), link: e.target.value } })}
                  placeholder="Drive, Figma, GitHub or live site link" className={inputClass} />
              </div>
              <div>
                <label className={labelClass} htmlFor="deliverable-message">Message for the client</label>
                <textarea id="deliverable-message" rows="3" required
                  value={(submissions[deliverableFor.task.id] || {}).message || ""}
                  onChange={(e) => setSubmissions({ ...submissions, [deliverableFor.task.id]: { ...(submissions[deliverableFor.task.id] || {}), message: e.target.value } })}
                  placeholder="What is included, and anything the client should check first." className={inputClass} />
              </div>
              <div className="flex flex-wrap gap-2">
                <button disabled={busy} className={primaryBtn}>{busy ? "Submitting..." : "Submit deliverable"}</button>
                <button type="button" onClick={() => setDeliverableFor(null)} className={outlineBtn}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
