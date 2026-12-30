# SkillSwap — Freelance Micro-Task Platform (Client)

SkillSwap is a freelance micro-task platform. Clients post small tasks, freelancers
send proposals, the client accepts one proposal and pays through Stripe, the
freelancer submits the work, and the money is released as earnings only after the
client approves it.

**Live link:** _add the deployed link here after deployment_
**Server repository:** `skillswap-server` (separate repo)

## Features

- Home page with hero, 6 latest open featured tasks, top 6 freelancers by earnings,
  how-it-works section and 6 work categories
- Browse tasks page with search, category filter, budget/deadline sorting and
  server-side pagination (9 tasks per page, 3-column grid)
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

## Tech stack

- Next.js (App Router, JavaScript) — the website
- Node.js + Express server (separate `skillswap-server` repo)
- NextUI (HeroUI) components, themed to the SkillSwap colours
- Tailwind CSS
- Lucide icons, React Hot Toast
- JWT login kept in an httpOnly cookie by the server (nothing in localStorage); Google login button activates when the server has Google OAuth keys

## Routes

| Route | Who can open it |
| --- | --- |
| `/` | Everyone |
| `/browse-tasks` | Everyone |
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
