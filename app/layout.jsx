import { Fraunces, Public_Sans } from "next/font/google";
import "./globals.css";
import Providers from "../src/components/Providers";
import Navbar from "../src/components/Navbar";
import Footer from "../src/components/Footer";

const fraunces = Fraunces({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-fraunces" });
const publicSans = Public_Sans({ subsets: ["latin"], variable: "--font-public-sans" });

export const metadata = {
  title: "SkillSwap — Freelance Micro-Task Platform",
  description:
    "SkillSwap is a freelance micro-task platform where clients post small tasks and freelancers send proposals, get paid through Stripe and build their earnings.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${publicSans.variable}`}>
      <body>
        <Providers>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <div className="flex-1">{children}</div>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
