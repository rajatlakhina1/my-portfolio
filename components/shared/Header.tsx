"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { NAV_LINKS } from "@/constants";
import { cn } from "@/lib/utils";
import Logo from "./Logo";
import MobileNav from "./MobileNav";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header
      className={cn(
        "pointer-events-none fixed inset-x-0 top-0 z-50 px-3 transition-[padding] duration-500 sm:px-5",
        scrolled ? "pt-2 sm:pt-3" : "pt-3 sm:pt-5",
      )}
    >
      <div
        className={cn(
          "mx-auto flex max-w-[1440px] items-center gap-2 transition-[max-width] duration-500",
          scrolled && "max-w-[1240px]",
        )}
      >
        <Logo />

        <nav
          aria-label="Primary navigation"
          className="pointer-events-auto relative hidden h-16 flex-1 items-center justify-center overflow-hidden rounded-[1.35rem] border border-[#172034]/10 bg-[#fff9ee]/95 px-2 shadow-[0_18px_55px_rgba(42,33,21,0.12)] backdrop-blur-2xl lg:flex"
        >
          <span
            className="absolute left-4 top-0 h-1 w-12 rounded-b-full bg-[#c95520]"
            aria-hidden="true"
          />
          <span
            className="absolute bottom-2 right-3 flex items-center gap-1"
            aria-hidden="true"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#c95520]" />
            <span className="h-1.5 w-3 rounded-full bg-[#f1b939]" />
            <span className="h-1.5 w-5 rounded-full bg-[#17a8bb]" />
          </span>

          {NAV_LINKS.map((link, index) => {
            const isActive =
              link.href === "/blog"
                ? pathname.startsWith("/blog") || pathname.startsWith("/articles")
                : false;

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "group relative flex items-center gap-2 rounded-full px-3 py-2.5 font-mono text-[9px] font-semibold uppercase tracking-[0.17em] text-[#263249]/75 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#07152f] hover:text-white",
                  isActive && "bg-[#07152f] text-white",
                )}
              >
                <span
                  className={cn(
                    "grid h-5 w-5 place-items-center rounded-full bg-[#c95520]/10 text-[7px] text-[#a63e18] transition-colors group-hover:bg-[#f6c453] group-hover:text-[#07152f]",
                    isActive && "bg-[#f6c453] text-[#07152f]",
                  )}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                {link.name}
              </Link>
            );
          })}
        </nav>

        <div className="pointer-events-auto hidden lg:flex">
          <Link
            href="/contact"
            className="group flex h-16 items-center gap-4 rounded-[1.35rem] border border-[#923816]/35 bg-[#b9471d] px-4 text-white shadow-[0_18px_55px_rgba(118,46,21,0.24)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#a63e18] xl:px-5"
          >
            <span className="hidden flex-col xl:flex">
              <span className="flex items-center gap-1.5 font-mono text-[7px] font-semibold uppercase tracking-[0.2em] text-white">
                <Sparkles className="h-3 w-3" />
                Have an idea?
              </span>
              <span className="mt-1 text-sm font-semibold tracking-[-0.02em]">
                Let&apos;s make it real
              </span>
            </span>
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[#fff4df] text-[#07152f] transition-transform duration-300 group-hover:rotate-12">
              <ArrowUpRight className="h-4 w-4" />
            </span>
            <span className="sr-only xl:hidden">Say hello</span>
          </Link>
        </div>

        <div className="pointer-events-auto ml-auto lg:hidden">
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
