// Same-origin calls: Next.js rewrites /api to the server, so the login
// cookie is first-party and survives refresh in every browser.
const API_BASE = "";

export async function api(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    credentials: "include",
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Something went wrong. Please try again.");
  return data;
}

export const usd = (amount) => `$${Number(amount || 0).toLocaleString("en-US")}`;
// Kept as an alias so older imports keep working; amounts are USD now.
export const taka = usd;

export const formatDate = (value) =>
  new Date(value).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

export function daysLeft(deadline) {
  const diff = Math.ceil((new Date(deadline) - Date.now()) / 86400000);
  if (diff < 0) return "Deadline passed";
  if (diff === 0) return "Due today";
  if (diff === 1) return "1 day left";
  return `${diff} days left`;
}

export const CATEGORIES = ["Design", "Writing", "Development", "Marketing", "Other"];
