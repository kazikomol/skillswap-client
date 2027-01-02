"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Bell, Menu, X, ArrowLeftRight, LayoutDashboard, LogOut } from "lucide-react";
import toast from "react-hot-toast";
import { Badge, Button } from "@heroui/react";
import { useAuth } from "../context/AuthContext";
import { api } from "../api";
import { Avatar } from "./ui";

function NavLink({ href, className, children }) {
  const pathname = usePathname();
  const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);
  return (
    <Link href={href} className={typeof className === "function" ? className({ isActive }) : className}>
      {children}
    </Link>
  );
}

function Notifications() {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState([]);
  const [unread, setUnread] = useState(0);
  const boxRef = useRef(null);

  const load = () =>
    api("/api/notifications")
      .then((data) => {
        setItems(data.notifications);
        setUnread(data.unread);
      })
      .catch(() => {});

  useEffect(() => {
    load();
    const timer = setInterval(load, 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const close = (e) => {
      if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const markRead = async (item) => {
    if (item.isRead) return;
    await api(`/api/notifications/${item.id}/read`, { method: "PATCH" }).catch(() => {});
    load();
  };

  return (
    <div className="relative" ref={boxRef}>
      <Badge.Anchor>
        <Button
          isIconOnly
          variant="outline"
          onPress={() => setOpen((v) => !v)}
          className="rounded-full border-[#e3d9c6] bg-white p-2.5 text-[#173f35] hover:border-[#173f35]"
          aria-label="Notifications"
        >
          <Bell size={18} />
        </Button>
        {unread > 0 && (
          <Badge color="danger" size="sm" className="bg-[#c4552d] font-bold text-white">
            <Badge.Label>{unread}</Badge.Label>
          </Badge>
        )}
      </Badge.Anchor>
      {open && (
        <div className="absolute right-0 z-50 mt-2 w-80 max-w-[86vw] overflow-hidden rounded-2xl border border-[#e3d9c6] bg-white shadow-xl">
          <div className="flex items-center justify-between border-b border-[#f3ecdc] px-4 py-3">
            <p className="text-sm font-extrabold text-[#173f35]">Notifications</p>
            {unread > 0 && (
              <button
                className="text-xs font-bold text-[#2e6b57] hover:underline"
                onClick={async () => {
                  await api("/api/notifications/read-all", { method: "PATCH" }).catch(() => {});
                  load();
                }}
              >
                Mark all read
              </button>
            )}
          </div>
          <div className="max-h-80 overflow-y-auto">
            {items.length === 0 && <p className="px-4 py-8 text-center text-sm text-stone-500">No notifications yet.</p>}
            {items.map((item) => (
              <button
                key={item.id}
                onClick={() => markRead(item)}
                className={`block w-full border-b border-[#faf6ee] px-4 py-3 text-left text-sm hover:bg-[#faf6ee] ${item.isRead ? "text-stone-500" : "font-semibold text-[#1c2420]"}`}
              >
                {item.message}
                <span className="mt-1 block text-xs font-normal text-stone-400">
                  {new Date(item.createdAt).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" })}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function Navbar() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    toast.success("Logged out. See you again.");
    router.push("/");
  };

  const linkClass = ({ isActive }) =>
    `rounded-full px-3.5 py-2 text-sm font-bold transition ${isActive ? "bg-[#173f35] text-white" : "text-[#173f35] hover:bg-[#f3ecdc]"}`;

  return (
    <header className="sticky top-0 z-40 border-b border-[#e3d9c6] bg-[#faf6ee]/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#173f35] text-[#f2b33d]">
            <ArrowLeftRight size={20} strokeWidth={2.6} />
          </span>
          <span className="font-display text-[22px] font-bold tracking-tight text-[#173f35]">
            Skill<span className="text-[#c4552d]">Swap</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          <NavLink href="/" className={linkClass}>Home</NavLink>
          <NavLink href="/browse-tasks" className={linkClass}>Browse Tasks</NavLink>
          <NavLink href="/browse-freelancers" className={linkClass}>Browse Freelancers</NavLink>
          {user && (<>
            <NavLink href="/profile" className={linkClass}>Profile</NavLink>
            <NavLink href={`/dashboard/${user.role}`} className={linkClass}>Dashboard</NavLink>
          </>)}
        </nav>

        <div className="flex items-center gap-2.5">
          {loading ? (
            <span className="hidden h-9 w-28 animate-pulse rounded-xl bg-[#efe6d2] sm:block" aria-label="Checking login" />
          ) : user ? (
            <>
              <Notifications />
              <div className="hidden items-center gap-2.5 sm:flex">
                <Avatar name={user.name} photoURL={user.photoURL} size="sm" />
                <div className="leading-tight">
                  <p className="max-w-32 truncate text-sm font-bold text-[#173f35]">{user.name}</p>
                  <p className="text-xs font-semibold text-stone-500 capitalize">{user.role}</p>
                </div>
              </div>
              <Button variant="outline" onPress={handleLogout} className="hidden items-center gap-1.5 rounded-xl border-[#173f35] px-3.5 py-2 text-sm font-bold text-[#173f35] hover:bg-[#173f35] hover:text-white md:inline-flex">
                <LogOut size={15} /> Logout
              </Button>
            </>
          ) : (
            <>
              <Link href="/login" className="hidden rounded-xl px-4 py-2 text-sm font-bold text-[#173f35] hover:bg-[#f3ecdc] sm:block">Login</Link>
              <Link href="/register" className="hidden rounded-xl bg-[#f2b33d] px-4 py-2 text-sm font-bold text-[#173f35] hover:bg-[#e5a62e] sm:block">Join SkillSwap</Link>
            </>
          )}
          <button className="rounded-xl border border-[#e3d9c6] bg-white p-2.5 text-[#173f35] md:hidden" onClick={() => setMenuOpen((v) => !v)} aria-label="Menu">
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="border-t border-[#e3d9c6] bg-white px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1" onClick={() => setMenuOpen(false)}>
            <NavLink href="/" className={linkClass}>Home</NavLink>
            <NavLink href="/browse-tasks" className={linkClass}>Browse Tasks</NavLink>
            <NavLink href="/browse-freelancers" className={linkClass}>Browse Freelancers</NavLink>
            {loading ? null : user ? (
              <>
                <NavLink href={`/dashboard/${user.role}`} className={linkClass}>
                  <span className="inline-flex items-center gap-2"><LayoutDashboard size={15} /> Dashboard</span>
                </NavLink>
                <NavLink href="/profile" className={linkClass}>Profile</NavLink>
                <button onClick={handleLogout} className="rounded-full px-3.5 py-2 text-left text-sm font-bold text-[#c4552d]">Logout</button>
              </>
            ) : (
              <>
                <NavLink href="/login" className={linkClass}>Login</NavLink>
                <NavLink href="/register" className={linkClass}>Join SkillSwap</NavLink>
              </>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
