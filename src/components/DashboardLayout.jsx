"use client";

import { Button } from "@heroui/react";
import { useAuth } from "../context/AuthContext";
import { Avatar, useTitle } from "./ui";

export default function DashboardLayout({ title, subtitle, tabs, activeTab, onTabChange, children }) {
  const { user } = useAuth();
  useTitle(title);

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-center gap-4">
        <Avatar name={user?.name} photoURL={user?.photoURL} size="lg" />
        <div>
          <h1 className="font-display text-3xl font-bold text-[#173f35] sm:text-4xl">{title}</h1>
          <p className="mt-0.5 text-sm text-stone-500">{subtitle}</p>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[220px_1fr]">
        <nav className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
          {tabs.map((tab) => (
            <Button
              key={tab.key}
              variant={activeTab === tab.key ? "primary" : "outline"}
              onPress={() => onTabChange(tab.key)}
              className={`flex shrink-0 items-center gap-2.5 rounded-xl px-4 py-3 text-left text-sm font-bold transition ${
                activeTab === tab.key
                  ? "bg-[#173f35] text-white"
                  : "border border-[#e3d9c6] bg-white text-[#173f35] hover:border-[#173f35]"
              }`}
            >
              <tab.icon size={17} className={activeTab === tab.key ? "text-[#f2b33d]" : "text-[#2e6b57]"} />
              {tab.label}
            </Button>
          ))}
        </nav>
        <section className="min-w-0">{children}</section>
      </div>
    </main>
  );
}
