"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";
import { Loading } from "./ui";

export default function ProtectedRoute({ role, children }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (loading) return;
    if (!user) {
      router.replace(`/login?from=${encodeURIComponent(pathname)}`);
    } else if (role && user.role !== role) {
      router.replace(`/dashboard/${user.role}`);
    }
  }, [loading, user, role, router, pathname]);

  if (loading || !user || (role && user.role !== role)) {
    return (
      <main className="mx-auto max-w-5xl px-4 py-16">
        <Loading text="Checking your login..." />
      </main>
    );
  }
  return children;
}
