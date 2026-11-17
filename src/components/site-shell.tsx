import Link from "next/link";
import type { ReactNode } from "react";
import { BrandMark } from "@/components/brand-mark";

const navigation = [
  { label: "Explore", href: "/explore" },
  { label: "Conversations", href: "/conversations" },
  { label: "About", href: "/about" },
];

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <header className="relative z-30 border-b border-[#d9d8ca]/80 bg-[#f3efe6]/90 backdrop-blur-md">
        <div className="mx-auto flex min-h-[82px] max-w-[1320px] items-center justify-between gap-4 px-5 sm:px-9">
          <div className="flex min-w-0 items-center gap-5 sm:gap-12">
            <BrandMark />
            <nav
              aria-label="Main navigation"
              className="hide-scrollbar flex min-w-0 items-center gap-4 overflow-x-auto sm:gap-8"
            >
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="shrink-0 rounded-full px-3 py-2 text-[14px] text-[#6f756c] transition-colors hover:bg-[#e4e9df] hover:text-[#496f78]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
          <div className="flex shrink-0 items-center gap-4">
            <Link
              href="/join"
              className="hidden text-[13px] text-[#625b52] hover:text-[#783e42] sm:block"
            >
              Join Lived
            </Link>
            <Link
              href="/share"
              className="rounded-full bg-[#9a4f4a] px-4 py-2.5 text-[13px] font-semibold text-[#fffaf2] shadow-[0_5px_16px_rgba(154,79,74,0.18)] transition hover:-translate-y-0.5 hover:bg-[#7f3f3c] sm:px-5"
            >
              Share your work
            </Link>
          </div>
        </div>
      </header>
      {children}
      <footer className="mt-12 border-t border-[#d9d8ca] bg-[#e8eadf]">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-6 px-5 py-8 sm:px-9 md:flex-row md:items-center md:justify-between">
          <div>
            <BrandMark />
            <p className="mt-2 text-[13px] text-[#756d63]">
              A home for work made by people.
            </p>
          </div>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-3">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[13px] text-[#756d63] hover:text-[#783e42]"
              >
                {item.label}
              </Link>
            ))}
            <Link href="/share" className="text-[13px] text-[#756d63] hover:text-[#783e42]">
              Share your work
            </Link>
            <Link href="/join" className="text-[13px] text-[#756d63] hover:text-[#783e42]">
              Join
            </Link>
            <Link href="/developers/api" className="text-[13px] text-[#756d63] hover:text-[#783e42]">
              For developers
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
