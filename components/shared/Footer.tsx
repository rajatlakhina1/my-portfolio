import Link from "next/link";
import { SITE_NAME } from "@/constants";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.07] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-6 md:flex-row">
        <div className="text-center md:text-left">
          <p className="text-sm font-semibold text-foreground">{SITE_NAME}</p>
          <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.22em] text-muted-foreground/55">
            © {new Date().getFullYear()} · The studio stays curious
          </p>
        </div>
        <div className="flex items-center gap-4 font-mono text-[8px] uppercase tracking-[0.2em] text-muted-foreground/55">
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
            Open to conversations
          </span>
          <Link
            href="/resources"
            className="border-l border-white/10 pl-4 transition-colors hover:text-primary"
          >
            Reading list
          </Link>
        </div>
        <SocialLinks />
      </div>
    </footer>
  );
}
