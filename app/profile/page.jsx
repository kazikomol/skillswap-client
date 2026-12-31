export const metadata = { title: "My Profile | SkillSwap" };
import ProtectedRoute from "../../src/components/ProtectedRoute";
import Profile from "../../src/views/Profile";
export default function Page() {
  return <ProtectedRoute><Profile /></ProtectedRoute>;
}
