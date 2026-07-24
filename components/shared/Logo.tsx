// components/shared/Logo.tsx
import Link from "next/link";
import { Asterisk } from "lucide-react";

const Logo = () => (
  <Link
    href="/"
    className="pointer-events-auto group flex h-16 shrink-0 items-center gap-3 overflow-hidden rounded-[1.35rem] border border-white/10 bg-[#07152f]/95 p-2 pr-3 text-white shadow-[0_18px_55px_rgba(3,13,31,0.24)] backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1 sm:pr-5"
    aria-label="Rajat Lakhina — home"
  >
    <span className="relative grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-[0.95rem] bg-[#f7ecda] text-[#07152f] shadow-[inset_0_0_0_1px_rgba(23,32,52,0.1)]">
      <span className="absolute -right-2 -top-2 h-6 w-6 rotate-45 bg-[#c95520]" />
      <Asterisk className="absolute bottom-1.5 left-1.5 h-3 w-3 text-[#17a8bb]" />
      <span className="font-mono text-xs font-black tracking-[-0.08em]">RL</span>
    </span>

    <span className="hidden min-w-0 sm:flex sm:flex-col">
      <span className="font-mono text-[7px] font-semibold uppercase tracking-[0.25em] text-[#f6c453]">
        Rajat Lakhina
      </span>
      <span className="mt-0.5 whitespace-nowrap text-sm font-semibold leading-tight tracking-[-0.025em] text-white">
        Systems, stories &amp; software
      </span>
    </span>

    <span
      className="ml-1 hidden items-end gap-1 border-l border-white/10 pl-3 xl:flex"
      aria-hidden="true"
    >
      <span className="h-3 w-1 rounded-full bg-[#c95520] transition-all duration-300 group-hover:h-6" />
      <span className="h-5 w-1 rounded-full bg-[#f6c453] transition-all duration-300 group-hover:h-3" />
      <span className="h-7 w-1 rounded-full bg-[#17a8bb] transition-all duration-300 group-hover:h-5" />
    </span>
  </Link>
);

export default Logo;
