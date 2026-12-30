export const metadata = { title: "Login | SkillSwap" };

import { Suspense } from "react";
import Login from "../../src/views/Login";
import { Loading } from "../../src/components/ui";

export default function Page() {
  return (
    <Suspense fallback={<main className="mx-auto max-w-5xl px-4 py-16"><Loading text="Loading login..." /></main>}>
      <Login />
    </Suspense>
  );
}
