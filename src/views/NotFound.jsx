"use client";

import Link from "next/link";
import { primaryBtn, useTitle } from "../components/ui";

export default function NotFound() {
  useTitle("Page Not Found");
  return (
    <main className="mx-auto max-w-3xl px-4 py-24 text-center">
      <p className="font-display text-7xl font-bold text-[#e3d9c6]">404</p>
      <h1 className="mt-2 font-display text-3xl font-bold text-[#173f35]">This page is not on the board</h1>
      <p className="mx-auto mt-2 max-w-md text-sm text-stone-500">
        The link may be old, or the page was moved. Open tasks are still waiting for you.
      </p>
      <Link href="/browse-tasks" className={`${primaryBtn} mt-7`}>Browse open tasks</Link>
    </main>
  );
}
