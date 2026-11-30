import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  title: "Company Intelligence Report",
  description: "Background checks on Singapore companies and individuals, compiled from court, regulator and registry records.",
};

const NAV = [
  { href: "/company", label: "Company report" },
  { href: "/person-check", label: "Individual screen" },
  { href: "/verify", label: "Verify a report" },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <header className="border-b border-navy-line bg-navy text-white">
          <div className="mx-auto flex max-w-[1080px] flex-wrap items-center justify-between gap-3 px-6 py-4">
            <Link href="/" className="inline-flex items-center gap-2.5 text-[17px] font-semibold tracking-tight text-white">
              <span aria-hidden="true" className="inline-flex size-7 items-center justify-center rounded-lg bg-amber">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0e1f4d" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="6" />
                  <path d="m20 20-4.5-4.5" />
                </svg>
              </span>
              Company Intelligence Report
            </Link>
            <nav aria-label="Main" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              {NAV.map((n) => (
                <Link key={n.href} href={n.href} className="text-mist hover:text-white">
                  {n.label}
                </Link>
              ))}
              <Link
                href="/contact"
                className="inline-flex min-h-10 items-center rounded-lg bg-amber px-4 font-semibold text-amber-deep hover:bg-[#e08e06]"
              >
                Contact us
              </Link>
            </nav>
          </div>
        </header>
        <div className="flex-1">{children}</div>
        <footer className="bg-navy text-mist">
          <div className="mx-auto flex max-w-[1080px] flex-col gap-5 px-6 pb-12 pt-9">
            <p className="max-w-3xl text-[13px] leading-relaxed">
              Reports are compiled from public sources by AI and may contain errors. They are not legal or financial advice
              and not a regulated KYC check. Verify important facts before relying on them.
            </p>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <nav aria-label="Footer" className="flex flex-wrap gap-5 text-[13px]">
                {[...NAV, { href: "/terms", label: "Terms" }, { href: "/privacy", label: "Privacy" }].map((n) => (
                  <Link key={n.href} href={n.href} className="text-white hover:underline">
                    {n.label}
                  </Link>
                ))}
              </nav>
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center rounded-lg border border-mist px-4 text-sm font-semibold text-white hover:bg-navy-raised"
              >
                Contact us
              </Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
