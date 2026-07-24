// components/shared/MobileNav.tsx
"use client";

import { useState } from "react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, Menu, Sparkles } from "lucide-react";
import { NAV_LINKS } from "@/constants";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import Logo from "./Logo";

const MobileNav = () => {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();

    return (
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
                <Button
                    variant="ghost"
                    size="icon"
                    className="h-14 w-14 rounded-[1.15rem] border border-[#172034]/10 bg-[#fff9ee]/95 text-[#07152f] shadow-[0_16px_40px_rgba(42,33,21,0.14)] backdrop-blur-xl hover:bg-white hover:text-[#c95520]"
                >
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Toggle navigation menu</span>
                </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full max-w-sm border-[#172034]/10 bg-[#f7ecda] p-5 text-[#172034]">
                <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                <div className="relative flex h-full flex-col overflow-hidden">
                    <div
                        className="absolute -right-20 top-32 h-56 w-56 rounded-full bg-[#17a8bb]/10 blur-3xl"
                        aria-hidden="true"
                    />
                    <div className="relative flex items-center border-b border-[#172034]/10 pb-5">
                        <Logo />
                    </div>
                    <div className="relative mt-9 flex items-center gap-2 font-mono text-[8px] font-semibold uppercase tracking-[0.2em] text-[#a63e18]">
                        <Sparkles className="h-3.5 w-3.5" />
                        Pick a chapter
                    </div>
                    <nav className="relative mt-5 flex flex-col">
                        {NAV_LINKS.map((link, index) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                aria-current={pathname === link.href ? "page" : undefined}
                                className={cn(
                                    "group flex items-center justify-between border-b border-[#172034]/10 py-5 text-xl font-semibold tracking-[-0.03em] text-[#263249] transition-colors hover:text-[#c95520]",
                                    pathname === link.href && "text-[#c95520]"
                                )}
                            >
                                <span className="flex items-center gap-3">
                                    <span className="grid h-7 w-7 place-items-center rounded-full bg-white/70 font-mono text-[8px] text-[#a63e18]">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>
                                    {link.name}
                                </span>
                                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-12" />
                            </Link>
                        ))}
                        <Link
                            href="/contact"
                            onClick={() => setIsOpen(false)}
                            className="mt-8 flex min-h-14 items-center justify-between rounded-2xl bg-[#b9471d] px-5 font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-white shadow-[0_18px_45px_rgba(118,46,21,0.2)]"
                        >
                            Let&apos;s make something
                            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#fff4df] text-[#07152f]">
                                <ArrowUpRight className="h-4 w-4" />
                            </span>
                        </Link>
                    </nav>
                    <div className="relative mt-auto flex items-center gap-2 border-t border-[#172034]/10 pt-5 font-mono text-[8px] uppercase tracking-[0.17em] text-[#263249]/75">
                        <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.55)]" />
                        Open to conversations
                    </div>
                </div>
            </SheetContent>
        </Sheet>
    );
};

export default MobileNav;
