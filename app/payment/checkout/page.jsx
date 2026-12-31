export const metadata = { title: "Payment Checkout | SkillSwap" };
import { Suspense } from "react";
import ProtectedRoute from "../../../src/components/ProtectedRoute";
import PaymentCheckout from "../../../src/views/PaymentCheckout";
import { Loading } from "../../../src/components/ui";
export default function Page() {
  return <ProtectedRoute role="client"><Suspense fallback={<main className="mx-auto max-w-2xl px-4 py-16"><Loading text="Loading checkout..." /></main>}><PaymentCheckout /></Suspense></ProtectedRoute>;
}
