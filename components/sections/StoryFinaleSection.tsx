import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import Reveal from "@/components/story/Reveal";
import { CONTACT_DETAILS } from "@/constants";

export default function StoryFinaleSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative overflow-hidden bg-[#efe2c8] px-4 py-28 text-[#172034] sm:px-6 sm:py-36 lg:px-8"
    >
      <div
        className="absolute left-1/2 top-1/2 h-[38rem] w-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-300/20 blur-[110px]"
        aria-hidden="true"
      />
      <Reveal>
        <div className="relative mx-auto max-w-[1200px] overflow-hidden rounded-[2.5rem] border border-[#172034]/10 bg-[#fffaf0]/72 px-6 py-16 text-center shadow-[0_40px_100px_rgba(94,65,37,0.1)] backdrop-blur-xl sm:px-12 sm:py-24">
          <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.28em] text-[#a64d1f]">
            Contact · Start with a conversation
          </p>
          <h2
            id="contact-title"
            className="mx-auto mt-7 max-w-5xl text-balance text-5xl font-semibold leading-[0.93] tracking-[-0.065em] sm:text-7xl lg:text-8xl"
          >
            Let&apos;s build something{" "}
            <span className="font-serif italic text-[#c95520]">
              worth keeping.
            </span>
          </h2>
          <p className="mx-auto mt-7 max-w-2xl text-pretty text-base leading-8 text-[#263249]/66 sm:text-lg">
            If you&apos;re shaping a mobile platform, an AI-enabled product, or
            the team that owns it, I&apos;d enjoy hearing what you&apos;re
            working through.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link
              href="/contact"
              className="studio-action studio-action-primary"
            >
              Start a conversation
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={`mailto:${CONTACT_DETAILS.email}`}
              className="studio-action"
            >
              {CONTACT_DETAILS.email}
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
