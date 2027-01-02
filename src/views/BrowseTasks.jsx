"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";
import { ListBox, Pagination, Select } from "@heroui/react";
import { api, CATEGORIES } from "../api";
import TaskCard from "../components/TaskCard";
import { Loading, EmptyState, useTitle, inputClass } from "../components/ui";

export default function BrowseTasks() {
  useTitle("Browse Tasks");
  const params = useSearchParams();
  const router = useRouter();
  const [tasks, setTasks] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  const page = Math.max(1, parseInt(params.get("page")) || 1);
  const search = params.get("search") || "";
  const category = params.get("category") || "";
  const sort = params.get("sort") || "newest";
  const [searchText, setSearchText] = useState(search);

  useEffect(() => setSearchText(search), [search]);

  // Live search: filter as the visitor types, without pressing Enter.
  useEffect(() => {
    const value = searchText.trim();
    if (value === search) return;
    const timer = setTimeout(() => update({ search: value }), 400);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchText]);

  useEffect(() => {
    setLoading(true);
    const query = new URLSearchParams({ page, limit: 9, sort });
    if (search) query.set("search", search);
    if (category) query.set("category", category);
    api(`/api/tasks?${query}`)
      .then((data) => {
        setTasks(data.tasks);
        setTotalPages(data.totalPages);
        setTotal(data.total);
      })
      .catch(() => setTasks([]))
      .finally(() => setLoading(false));
  }, [page, search, category, sort]);

  const update = (changes) => {
    const next = new URLSearchParams(params);
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    if (!("page" in changes)) next.delete("page");
    router.replace(next.toString() ? `/browse-tasks?${next}` : "/browse-tasks", { scroll: false });
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <p className="text-xs font-extrabold tracking-widest text-[#c4552d] uppercase">Open tasks</p>
      <h1 className="mt-1 font-display text-4xl font-bold text-[#173f35]">Browse tasks</h1>
      <p className="mt-2 max-w-2xl text-sm text-stone-600">
        {total} open {total === 1 ? "task" : "tasks"} waiting for proposals. Open a task to see the full brief and send your price.
      </p>

      <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-[#e3d9c6] bg-white p-4 lg:flex-row">
        <form
          className="relative flex-1"
          onSubmit={(e) => {
            e.preventDefault();
            update({ search: searchText.trim() });
          }}
        >
          <Search size={17} className="absolute top-1/2 left-3.5 -translate-y-1/2 text-stone-400" />
          <input
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Search by task title..."
            className={`${inputClass} pl-10`}
          />
        </form>
        <Select
          aria-label="Category"
          className="lg:w-52"
          selectedKey={category || "all"}
          onSelectionChange={(key) => update({ category: key === "all" ? "" : String(key) })}
        >
          <Select.Trigger className={inputClass}>
            <Select.Value />
            <Select.Indicator />
          </Select.Trigger>
          <Select.Popover>
            <ListBox>
              <ListBox.Item id="all" textValue="All categories">All categories</ListBox.Item>
              {CATEGORIES.map((c) => (
                <ListBox.Item key={c} id={c} textValue={c}>{c}</ListBox.Item>
              ))}
            </ListBox>
          </Select.Popover>
        </Select>
        <Select
          aria-label="Sort tasks"
          className="lg:w-52"
          selectedKey={sort}
          onSelectionChange={(key) => update({ sort: String(key) })}
        >
          <Select.Trigger className={inputClass}>
            <Select.Value />
            <Select.Indicator />
          </Select.Trigger>
          <Select.Popover>
            <ListBox>
              <ListBox.Item id="newest" textValue="Newest first">Newest first</ListBox.Item>
              <ListBox.Item id="budget-high" textValue="Budget: high to low">Budget: high to low</ListBox.Item>
              <ListBox.Item id="budget-low" textValue="Budget: low to high">Budget: low to high</ListBox.Item>
              <ListBox.Item id="deadline" textValue="Deadline: nearest first">Deadline: nearest first</ListBox.Item>
            </ListBox>
          </Select.Popover>
        </Select>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          onClick={() => update({ category: "" })}
          className={`rounded-full px-3.5 py-1.5 text-xs font-bold ${!category ? "bg-[#173f35] text-white" : "border border-[#d8cbb0] bg-white text-[#173f35]"}`}
        >
          All
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => update({ category: c })}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold ${category === c ? "bg-[#173f35] text-white" : "border border-[#d8cbb0] bg-white text-[#173f35] hover:border-[#173f35]"}`}
          >
            {c}
          </button>
        ))}
      </div>

      {loading ? (
        <Loading text="Loading tasks..." />
      ) : tasks.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            title="No task matched your search"
            message="Try a shorter word, or clear the category filter to see every open task."
            action={
              <button onClick={() => router.replace("/browse-tasks", { scroll: false })} className="mt-5 rounded-xl bg-[#173f35] px-5 py-2.5 text-sm font-bold text-white">
                Show all open tasks
              </button>
            }
          />
        </div>
      ) : (
        <>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {tasks.map((task) => <TaskCard key={task.id} task={task} />)}
          </div>
          {totalPages > 1 && (
            <Pagination className="mt-10 flex items-center justify-center" aria-label="Browse tasks pages">
              <Pagination.Content className="flex items-center gap-2">
                <Pagination.Item>
                  <Pagination.Previous
                    isDisabled={page <= 1}
                    onPress={() => update({ page: String(page - 1) })}
                    className="flex items-center gap-1 rounded-xl border border-[#d8cbb0] bg-white px-3.5 py-2 text-sm font-bold text-[#173f35] disabled:opacity-40"
                  >
                    <ChevronLeft size={16} /> Prev
                  </Pagination.Previous>
                </Pagination.Item>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <Pagination.Item key={p}>
                    <Pagination.Link
                      isActive={p === page}
                      onPress={() => update({ page: String(p) })}
                      className={`flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold ${p === page ? "bg-[#173f35] text-white" : "border border-[#d8cbb0] bg-white text-[#173f35]"}`}
                    >
                      {p}
                    </Pagination.Link>
                  </Pagination.Item>
                ))}
                <Pagination.Item>
                  <Pagination.Next
                    isDisabled={page >= totalPages}
                    onPress={() => update({ page: String(page + 1) })}
                    className="flex items-center gap-1 rounded-xl border border-[#d8cbb0] bg-white px-3.5 py-2 text-sm font-bold text-[#173f35] disabled:opacity-40"
                  >
                    Next <ChevronRight size={16} />
                  </Pagination.Next>
                </Pagination.Item>
              </Pagination.Content>
            </Pagination>
          )}
        </>
      )}
    </main>
  );
}
