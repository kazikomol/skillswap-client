export const metadata = { title: "Freelancer Dashboard | SkillSwap" };

import ProtectedRoute from "../../../src/components/ProtectedRoute";
import FreelancerDashboard from "../../../src/views/FreelancerDashboard";

export default function Page() {
  return (
    <ProtectedRoute role="freelancer">
      <FreelancerDashboard />
    </ProtectedRoute>
  );
}
