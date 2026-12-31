"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { BadgeCheck } from "lucide-react";
import toast from "react-hot-toast";
import { api, usd } from "../api";
import { Loading, useTitle, primaryBtn } from "../components/ui";

export default function PaymentSuccess() {
  useTitle("Payment Successful");
  const params = useSearchParams();
  const [payment, setPayment] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const sessionId = params.get("session_id");
    if (sessionId) {
      // Server verifies the Stripe session before marking the payment paid.
      api("/api/confirm-session", { method: "POST", body: { session_id: sessionId } })
        .then((data) => { setPayment(data.payment); toast.success(data.message); })
        .catch((err) => toast.error(err.message))
        .finally(() => setLoading(false));
    } else {
      try {
        const saved = sessionStorage.getItem("skillswap-payment");
        if (saved) setPayment(JSON.parse(saved));
      } catch {}
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <main className="mx-auto max-w-2xl px-4 py-14 sm:px-6">
      <section className="rounded-3xl border border-[#e3d9c6] bg-white p-7 text-center sm:p-10">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#173f35] text-[#f2b33d]">
          <BadgeCheck size={32} />
        </span>
        <h1 className="mt-5 font-display text-3xl font-bold text-[#173f35]">Payment successful</h1>
        {loading ? <Loading text="Confirming your payment..." /> : (
          <>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">
              Your payment is confirmed and the freelancer can start the work now.
              Earnings are released after you approve the submitted work.
            </p>
            {payment && (
              <dl className="mx-auto mt-6 max-w-md space-y-3 rounded-2xl bg-[#f3ecdc] p-5 text-left text-sm">
                <div className="flex justify-between gap-4"><dt className="font-bold text-stone-500">Task</dt><dd className="text-right font-bold text-[#173f35]">{payment.taskTitle}</dd></div>
                <div className="flex justify-between gap-4"><dt className="font-bold text-stone-500">Freelancer</dt><dd className="font-bold text-[#173f35]">{payment.freelancerName}</dd></div>
                <div className="flex justify-between gap-4"><dt className="font-bold text-stone-500">Amount paid</dt><dd className="font-display text-lg font-bold text-[#c4552d]">{usd(payment.amount)}</dd></div>
                {payment.mode === "local-test" && (
                  <p className="rounded-lg bg-[#fff8e8] px-3 py-2 text-xs font-bold text-[#8a5a12]">
                    Simulated local test payment — no real money moved.
                  </p>
                )}
              </dl>
            )}
            <Link href="/dashboard/client" className={`${primaryBtn} mt-7`}>Go to Dashboard</Link>
          </>
        )}
      </section>
    </main>
  );
}
