# SkillSwap — Freelance Micro-Task Platform (Client)

SkillSwap is a freelance micro-task platform. Clients post small tasks, freelancers
send proposals, the client accepts one proposal and pays through Stripe, the
freelancer submits the work, and the money is released as earnings only after the
client approves it.

**Purpose:** SkillSwap helps clients post small one-time tasks and freelancers
send proposals, get hired, submit work and earn after client approval — a
simpler marketplace for fast micro-jobs.

**Live link:** https://skillswap-client-peach.vercel.app
**Server repository:** `skillswap-server` (separate repo)

## Features

- Home page with hero ("Get your tasks done by skilled freelancers"), latest featured tasks, top freelancers with star rating and finished jobs,
  how-it-works section and the 5 doc categories (Design, Writing, Development, Marketing, Other); budgets in USD
- Browse tasks page with search, category filter, budget/deadline sorting and
  server-side pagination (9 tasks per page, 3-column grid)
- Browse Freelancers page and public freelancer profiles with rating, finished jobs, hourly rate, bio and client reviews
- Profile page: edit name/photo; freelancers also edit skills, bio and hourly rate (USD)
- Payment checkout and payment success pages; client star-rating review after approval
- Protected task details page with a proposal form; a client cannot propose on
  their own task
- Register as Client or Freelancer (name, email, photo URL, password, role, skills
  for freelancers), login with password show/hide, Google login button
- Client dashboard: real stats, create/edit/delete tasks, accept or reject
  proposals (accepting auto-rejects the other pending proposals), pay through
  Stripe Checkout, review submitted work and approve it, payment history
- Freelancer dashboard: proposal stats, my proposals table with withdraw for
  pending proposals, active projects with submit-work form, earnings history
- Admin dashboard: platform stats, block/unblock users (blocked users cannot log
  in), manage and delete tasks, all transactions
- In-app notifications with a bell icon and unread badge; clicking a notification
  marks it as read
- Role-based protected routes, dynamic page titles, toast messages for every
  success and error, responsive layout for mobile and desktop

## npm packages used

- `next`, `react`, `react-dom` — Next.js App Router website (JavaScript)
- `@heroui/react`, `@heroui/styles` — NextUI/HeroUI components
- `tailwindcss`, `@tailwindcss/postcss`, `tailwind-variants` — styling
- `lucide-react` — icons
- `react-hot-toast` — toast notifications

## Tech stack

- Next.js (App Router, JavaScript) — the website
- Node.js + Express server (separate `skillswap-server` repo)
- NextUI (HeroUI) components, themed to the SkillSwap colours
- Tailwind CSS
- Lucide icons, React Hot Toast
- JWT login kept in an httpOnly cookie by the server (nothing in localStorage); Google login button activates when the server has Google OAuth keys; new Google users join as Client

## Routes

| Route | Who can open it |
| --- | --- |
| `/` | Everyone |
| `/browse-tasks` | Everyone |
| `/browse-freelancers` | Everyone |
| `/freelancers/[id]` | Everyone |
| `/profile` | Logged-in users |
| `/payment/checkout` | Client only |
| `/payment/success` | Client only |
| `/tasks/[id]` | Logged-in users |
| `/login` | Everyone |
| `/register` | Everyone |
| `/dashboard/client` | Client only |
| `/dashboard/freelancer` | Freelancer only |
| `/dashboard/admin` | Admin only |

## Run locally

First start the server (see the server README), then:

```bash
npm install
npm run dev
```

The website runs on http://localhost:3000 and talks to the Node.js server on
http://localhost:5000. Copy `.env.example` to `.env.local` if your server runs
somewhere else (`NEXT_PUBLIC_API_URL`).

Production build and start:

```bash
npm run build
npm start
```

## Admin credentials (seeded)

These accounts are created by the server seed script for testing. Change the
passwords before real submission/use.

- **Admin:** `admin@skillswap.local` / `Admin@12345`
- **Client (test):** `tanvir@skillswap.local` / `Client@12345`
- **Freelancer (test):** `arif@skillswap.local` / `Freelancer@12345`

There are intentionally **no demo-login buttons** anywhere in the UI. Test
accounts are typed in manually from this README.

## Deployment notes

- Deploy on Vercel (or any Node.js host) with `npm run build` / `npm start`.
  Next.js routing means reloading any route works without extra config.
- Set `NEXT_PUBLIC_API_URL` to the deployed server URL (see `.env.example`),
  and set the server's `CLIENT_URL` to this site's URL so login cookies and
  Stripe redirects work, then redeploy.

# skillswap-client
