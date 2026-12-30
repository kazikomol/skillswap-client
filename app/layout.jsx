export const metadata = {
  title: "SkillSwap — Freelance Micro-Task Platform",
  description:
    "SkillSwap is a freelance micro-task platform where clients post small tasks and freelancers send proposals, get paid through Stripe and build their earnings.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
