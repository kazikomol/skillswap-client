export const metadata = { title: "Client Dashboard | SkillSwap" };

import { Suspense } from "react";
import ProtectedRoute from "../../../src/components/ProtectedRoute";
import ClientDashboard from "../../../src/views/ClientDashboard";
import { Loading } from "../../../src/components/ui";

export default function Page() {
  return (
    <ProtectedRoute role="client">
      <Suspense fallback={<main className="mx-auto max-w-7xl px-4 py-12"><Loading text="Loading dashboard..." /></main>}>
        <ClientDashboard />
      </Suspense>
    </ProtectedRoute>
  );
}
