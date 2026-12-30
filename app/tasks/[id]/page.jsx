export const metadata = { title: "Task Details | SkillSwap" };

import ProtectedRoute from "../../../src/components/ProtectedRoute";
import TaskDetails from "../../../src/views/TaskDetails";

export default function Page() {
  return (
    <ProtectedRoute>
      <TaskDetails />
    </ProtectedRoute>
  );
}
