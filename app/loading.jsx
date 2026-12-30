import { Loading } from "../src/components/ui";

export default function PageLoading() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-12">
      <Loading text="Loading..." />
    </main>
  );
}
