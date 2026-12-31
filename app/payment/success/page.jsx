export const metadata = { title: "Payment Successful | SkillSwap" };
import { Suspense } from "react";
import ProtectedRoute from "../../../src/components/ProtectedRoute";
import PaymentSuccess from "../../../src/views/PaymentSuccess";
import { Loading } from "../../../src/components/ui";
export default function Page() {
  return <ProtectedRoute role="client"><Suspense fallback={<main className="mx-auto max-w-2xl px-4 py-16"><Loading text="Loading payment..." /></main>}><PaymentSuccess /></Suspense></ProtectedRoute>;
}
