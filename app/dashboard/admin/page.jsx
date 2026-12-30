export const metadata = { title: "Admin Dashboard | SkillSwap" };

import ProtectedRoute from "../../../src/components/ProtectedRoute";
import AdminDashboard from "../../../src/views/AdminDashboard";

export default function Page() {
  return (
    <ProtectedRoute role="admin">
      <AdminDashboard />
    </ProtectedRoute>
  );
}
