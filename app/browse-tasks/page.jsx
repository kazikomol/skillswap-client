export const metadata = { title: "Browse Tasks | SkillSwap" };

import { Suspense } from "react";
import BrowseTasks from "../../src/views/BrowseTasks";
import { Loading } from "../../src/components/ui";

export default function Page() {
  return (
    <Suspense fallback={<main className="mx-auto max-w-7xl px-4 py-12"><Loading text="Loading tasks..." /></main>}>
      <BrowseTasks />
    </Suspense>
  );
}
