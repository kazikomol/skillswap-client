"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { LayoutDashboard, Users, ClipboardList, ReceiptText, Trash2, Ban, CircleCheck } from "lucide-react";
import toast from "react-hot-toast";
import { api, taka, formatDate } from "../api";
import DashboardLayout from "../components/DashboardLayout";
import { Avatar, Loading, EmptyState, StatCard, StatusBadge } from "../components/ui";

const TABS = [
  { key: "overview", label: "Overview", icon: LayoutDashboard },
  { key: "users", label: "Manage Users", icon: Users },
  { key: "tasks", label: "Manage Tasks", icon: ClipboardList },
  { key: "transactions", label: "Transactions", icon: ReceiptText },
];

export default function AdminDashboard() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [tab, setTabState] = useState(() => searchParams.get("tab") || "overview");
  const setTab = (key) => { setTabState(key); router.replace(`?tab=${key}`, { scroll: false }); };
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    const [overview, allUsers, allTasks, allTransactions] = await Promise.all([
      api("/api/admin/overview"), api("/api/admin/users"),
      api("/api/admin/tasks"), api("/api/admin/transactions"),
    ]);
    setStats(overview.stats);
    setUsers(allUsers.users);
    setTasks(allTasks.tasks);
    setTransactions(allTransactions.transactions);
  }, []);

  useEffect(() => {
    load().catch((err) => toast.error(err.message)).finally(() => setLoading(false));
  }, [load]);

  const run = async (action) => {
    setBusy(true);
    try {
      const data = await action();
      toast.success(data.message || "Done.");
      await load();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <DashboardLayout
      title="Admin Dashboard"
      subtitle="Keep the platform clean: manage users, tasks and every transaction."
      tabs={TABS} activeTab={tab} onTabChange={setTab}
    >
      {loading ? <Loading text="Loading admin data..." /> : (
        <>
          {tab === "overview" && stats && (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard label="Total users" value={stats.totalUsers} icon={Users} />
              <StatCard label="Total tasks" value={stats.totalTasks} icon={ClipboardList} />
              <StatCard label="Active tasks" value={stats.activeTasks} icon={ReceiptText} />
              <StatCard label="Total revenue (USD)" value={taka(stats.totalRevenue)} icon={LayoutDashboard} accent />
            </div>
          )}

          {tab === "users" && (
            <div>
              <h3 className="mb-5 font-display text-2xl font-bold text-[#173f35]">Manage users</h3>
              <div className="overflow-x-auto rounded-2xl border border-[#e3d9c6] bg-white">
                <table className="w-full min-w-[680px] text-left text-sm">
                  <thead className="bg-[#f3ecdc] text-xs tracking-wide text-[#173f35] uppercase">
                    <tr><th className="px-5 py-3.5">User</th><th className="px-5 py-3.5">Role</th><th className="px-5 py-3.5">Joined</th><th className="px-5 py-3.5">Status</th><th className="px-5 py-3.5" /></tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user.id} className="border-t border-[#f3ecdc]">
                        <td className="px-5 py-3.5">
                          <span className="flex items-center gap-3">
                            <Avatar name={user.name} photoURL={user.photoURL} size="sm" />
                            <span>
                              <span className="block font-bold text-[#173f35]">{user.name}</span>
                              <span className="text-xs text-stone-500">{user.email}</span>
                            </span>
                          </span>
                        </td>
                        <td className="px-5 py-3.5 font-semibold capitalize">{user.role}</td>
                        <td className="px-5 py-3.5 text-stone-500">{formatDate(user.createdAt)}</td>
                        <td className="px-5 py-3.5"><StatusBadge status={user.status} /></td>
                        <td className="px-5 py-3.5 text-right">
                          {user.role !== "admin" && (
                            user.status === "blocked" ? (
                              <button disabled={busy} onClick={() => run(() => api(`/api/admin/users/${user.id}/status`, { method: "PATCH", body: { status: "active" } }))}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 px-3 py-1.5 text-xs font-bold text-emerald-800 hover:bg-emerald-50">
                                <CircleCheck size={14} /> Unblock
                              </button>
                            ) : (
                              <button disabled={busy} onClick={() => run(() => api(`/api/admin/users/${user.id}/status`, { method: "PATCH", body: { status: "blocked" } }))}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-bold text-red-700 hover:bg-red-50">
                                <Ban size={14} /> Block
                              </button>
                            )
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-xs font-semibold text-stone-400">A blocked user cannot log in until you unblock the account.</p>
            </div>
          )}

          {tab === "tasks" && (
            <div>
              <h3 className="mb-5 font-display text-2xl font-bold text-[#173f35]">Manage tasks</h3>
              {tasks.length === 0 ? <EmptyState title="No tasks on the platform" message="Tasks posted by clients will appear here." /> : (
                <div className="overflow-x-auto rounded-2xl border border-[#e3d9c6] bg-white">
                  <table className="w-full min-w-[680px] text-left text-sm">
                    <thead className="bg-[#f3ecdc] text-xs tracking-wide text-[#173f35] uppercase">
                      <tr><th className="px-5 py-3.5">Task</th><th className="px-5 py-3.5">Client</th><th className="px-5 py-3.5">Status</th><th className="px-5 py-3.5">Budget</th><th className="px-5 py-3.5" /></tr>
                    </thead>
                    <tbody>
                      {tasks.map((task) => (
                        <tr key={task.id} className="border-t border-[#f3ecdc]">
                          <td className="px-5 py-3.5">
                            <span className="block font-bold text-[#173f35]">{task.title}</span>
                            <span className="text-xs text-stone-500">{task.category} · {task.proposalCount} proposal(s)</span>
                          </td>
                          <td className="px-5 py-3.5 font-semibold">{task.clientName}</td>
                          <td className="px-5 py-3.5"><StatusBadge status={task.status} /></td>
                          <td className="px-5 py-3.5 font-bold">{taka(task.budget)}</td>
                          <td className="px-5 py-3.5 text-right">
                            <button disabled={busy}
                              onClick={() => {
                                if (window.confirm(`Delete "${task.title}" from the platform?`)) {
                                  run(() => api(`/api/tasks/${task.id}`, { method: "DELETE" }));
                                }
                              }}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-bold text-red-700 hover:bg-red-50">
                              <Trash2 size={14} /> Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {tab === "transactions" && (
            <div>
              <h3 className="mb-5 font-display text-2xl font-bold text-[#173f35]">All transactions</h3>
              {transactions.length === 0 ? <EmptyState title="No transactions yet" message="Client payments will be recorded here." /> : (
                <div className="overflow-x-auto rounded-2xl border border-[#e3d9c6] bg-white">
                  <table className="w-full min-w-[760px] text-left text-sm">
                    <thead className="bg-[#f3ecdc] text-xs tracking-wide text-[#173f35] uppercase">
                      <tr><th className="px-5 py-3.5">Task</th><th className="px-5 py-3.5">Client Email</th><th className="px-5 py-3.5">Freelancer Email</th><th className="px-5 py-3.5">Payment Date</th><th className="px-5 py-3.5">Payment Status</th><th className="px-5 py-3.5 text-right">Payout Size</th></tr>
                    </thead>
                    <tbody>
                      {transactions.map((payment) => (
                        <tr key={payment.id} className="border-t border-[#f3ecdc]">
                          <td className="px-5 py-3.5 font-semibold text-[#173f35]">{payment.taskTitle || "Deleted task"}</td>
                          <td className="px-5 py-3.5">{payment.clientEmail || payment.clientName}</td>
                          <td className="px-5 py-3.5">{payment.freelancerEmail || payment.freelancerName}</td>
                          <td className="px-5 py-3.5 text-stone-500">{formatDate(payment.createdAt)}</td>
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
    </DashboardLayout>
  );
}
