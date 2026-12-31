"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { CreditCard, ShieldCheck } from "lucide-react";
import toast from "react-hot-toast";
import { api } from "../api";
import { useTitle, primaryBtn, amberBtn, outlineBtn } from "../components/ui";

export default function PaymentCheckout() {
  useTitle("Payment Checkout");
  const params = useSearchParams();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const localPaymentId = params.get("localPayment");
  const cancelled = params.get("cancelled");

  const confirmLocal = async () => {
    setBusy(true);
    try {
      const data = await api(`/api/payments/local-confirm/${localPaymentId}`, { method: "POST" });
      sessionStorage.setItem("skillswap-payment", JSON.stringify(data.payment));
      router.push("/payment/success?local=1");
    } catch (err) {
      toast.error(err.message);
      setBusy(false);
    }
  };

  return (
    <main className="mx-auto max-w-2xl px-4 py-14 sm:px-6">
      <section className="rounded-3xl border border-[#e3d9c6] bg-white p-7 sm:p-10">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#173f35] text-[#f2b33d]">
          <CreditCard size={23} />
        </span>
        <h1 className="mt-5 font-display text-3xl font-bold text-[#173f35]">Payment checkout</h1>
        {cancelled ? (
          <>
            <p className="mt-3 leading-relaxed text-stone-600">
              Payment was cancelled. The proposal is still accepted — you can pay again
              from Proposals Received in your dashboard.
            </p>
            <Link href="/dashboard/client" className={`${primaryBtn} mt-6`}>Go to Dashboard</Link>
          </>
        ) : localPaymentId ? (
          <>
            <div className="mt-5 rounded-2xl border-2 border-dashed border-[#f2b33d] bg-[#fff8e8] p-5">
              <h2 className="font-display text-lg font-bold text-[#173f35]">Local test checkout (simulated)</h2>
              <p className="mt-1 text-sm leading-relaxed text-stone-600">
                Stripe keys are not added to the server yet, so this payment is simulated
                for testing. No real money moves and no card is charged. When a Stripe
                secret key is added, this step becomes real Stripe Checkout.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <button disabled={busy} onClick={confirmLocal} className={amberBtn}>
                <CreditCard size={16} /> {busy ? "Confirming..." : "Confirm test payment"}
              </button>
              <Link href="/dashboard/client" className={outlineBtn}>Cancel</Link>
            </div>
          </>
        ) : (
          <>
            <p className="mt-3 flex gap-2 leading-relaxed text-stone-600">
              <ShieldCheck size={19} className="mt-0.5 shrink-0 text-[#2e6b57]" />
              Card payment happens on Stripe Checkout. Accept a proposal in your dashboard
              and you will be sent to the secure Stripe page to pay.
            </p>
            <Link href="/dashboard/client" className={`${primaryBtn} mt-6`}>Go to Dashboard</Link>
          </>
        )}
      </section>
    </main>
  );
}
