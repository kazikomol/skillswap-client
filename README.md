<div align="center">

# SkillSwap

### Freelance Micro-Task Platform — Client

Post a small task, receive proposals, pay securely, and approve the finished work.

[![Live Website](https://img.shields.io/badge/Live_Website-Open_SkillSwap-14532d?style=for-the-badge)](https://skillswap-client-peach.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)](https://nextjs.org)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES2023-f7df1e?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)

**Live site:** https://skillswap-client-peach.vercel.app  
**Server repo:** https://github.com/kazikomol/skillswap-server

</div>

---

## About

SkillSwap is a simpler marketplace for small one-time tasks. Clients post work, freelancers send proposals, the client accepts one proposal and pays through Stripe, the freelancer submits the deliverable, and earnings are released only after client approval.

## Key Features

- **Home** — hero, featured tasks, top freelancers with ratings, how it works, and categories
- **Browse Tasks** — live title search, category filter, sorting, and server-side pagination
- **Browse Freelancers** — public profiles with skills, bio, hourly rate, rating, finished jobs, and reviews
- **Client Dashboard** — post/edit/delete tasks, manage proposals, pay, approve work, and leave reviews
- **Freelancer Dashboard** — proposals, active projects, deliverable submission, profile editing, and earnings
- **Admin Dashboard** — users, tasks, transactions, platform stats, and block/unblock controls
- **Payments** — Stripe Checkout, payment success page, and server-side payment verification
- **Auth** — email/password, Google login, role-based protected routes, and JWT in an httpOnly cookie
- **Notifications** — bell icon with unread badge for proposals, payments, submissions, and earnings

## Tech Stack

| Area | Technology |
| --- | --- |
| Framework | Next.js App Router |
| Language | JavaScript |
| UI | NextUI / HeroUI |
| Styling | Tailwind CSS |
| Icons | Lucide React |
| Notifications | React Hot Toast |
| Deployment | Vercel |

## npm Packages

- `next`, `react`, `react-dom`
- `@heroui/react`, `@heroui/styles`
- `tailwindcss`, `@tailwindcss/postcss`, `tailwind-variants`
- `lucide-react`
- `react-hot-toast`

## Routes

| Route | Access |
| --- | --- |
| `/` | Everyone |
| `/browse-tasks` | Everyone |
| `/browse-freelancers` | Everyone |
| `/freelancers/[id]` | Everyone |
| `/login`, `/register` | Everyone |
| `/tasks/[id]` | Logged-in users |
| `/profile` | Logged-in users |
| `/dashboard/client` | Client |
| `/dashboard/freelancer` | Freelancer |
| `/dashboard/admin` | Admin |
| `/payment/checkout`, `/payment/success` | Client |

## Run Locally

Start the server first, then:

```bash
npm install
npm run dev
```

Open http://localhost:3000. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_API_URL` if the server runs somewhere else.

Production build:

```bash
npm run build
npm start
```

## Test Accounts

> Type these manually — there are no demo-login buttons in the UI. Change passwords before real use.

| Role | Email | Password |
| --- | --- | --- |
| Admin | `admin@skillswap.local` | `Admin@12345` |
| Client | `tanvir@skillswap.local` | `Client@12345` |
| Freelancer | `arif@skillswap.local` | `Freelancer@12345` |

## Deployment

Deployed on **Vercel**. Set `NEXT_PUBLIC_API_URL` to the deployed server URL, and set the server `CLIENT_URL` to this site URL for cookies and Stripe redirects.

# skillswap-client
