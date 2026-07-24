import Image from "next/image";
import { Building2, CalendarDays } from "lucide-react";
import Reveal from "@/components/story/Reveal";
import { EXPERIENCE } from "@/constants";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="relative bg-[#06142f] text-white"
    >
      <div className="relative flex min-h-[88svh] items-center overflow-hidden px-4 py-28 sm:px-6 lg:px-8">
        <Image
          src="/rajat-systems-observatory.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[42%_center]"
        />
        <div
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(3,12,31,0.08)_0%,rgba(3,12,31,0.2)_44%,rgba(3,12,31,0.95)_76%,#06142f_100%),linear-gradient(0deg,#06142f_0%,transparent_34%)]"
          aria-hidden="true"
        />

        <div className="relative mx-auto flex w-full max-w-[1360px] justify-end">
          <Reveal className="max-w-xl rounded-[2rem] border border-cyan-100/10 bg-[#06142f]/70 p-7 shadow-2xl backdrop-blur-xl sm:p-10">
            <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.28em] text-cyan-300">
              Experience · Mobile systems
            </p>
            <h2
              id="experience-title"
              className="mt-6 text-balance text-5xl font-semibold leading-[0.92] tracking-[-0.06em] sm:text-7xl"
            >
              I shape products from{" "}
              <span className="text-cyan-300">code to team.</span>
            </h2>
            <p className="mt-6 text-pretty text-base leading-8 text-blue-50/70 sm:text-lg">
              The role evolved from building iOS interfaces to creating the
              architecture, delivery environment, and shared understanding that
              let ambitious product teams move well.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="px-4 pb-28 sm:px-6 sm:pb-36 lg:px-8">
        <div className="mx-auto max-w-[1360px]">
          <div className="mb-10 flex flex-col justify-between gap-5 border-b border-white/10 pb-7 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-cyan-300">
                Career timeline
              </p>
              <h3 className="mt-3 text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">
                Ten years of increasing scope.
              </h3>
            </div>
            <p className="max-w-md text-sm leading-7 text-blue-50/72">
              Consumer products, regulated platforms, real-time media, and
              enterprise systems—always with the same focus on clarity and
              resilient delivery.
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {EXPERIENCE.map((experience, index) => (
              <Reveal
                key={experience.company}
                delay={Math.min(index * 0.06, 0.2)}
                className={index === 0 ? "lg:col-span-2" : ""}
              >
                <article className="group h-full rounded-[1.75rem] border border-cyan-100/10 bg-white/[0.035] p-6 transition-colors duration-500 hover:border-cyan-200/25 hover:bg-white/[0.055] sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-5">
                    <div className="flex items-start gap-4">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-cyan-200/15 bg-cyan-300/[0.08] text-cyan-300">
                        <Building2 className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-cyan-200/85">
                          {String(index + 1).padStart(2, "0")}
                        </p>
                        <h4 className="mt-1 text-2xl font-semibold tracking-[-0.03em]">
                          {experience.company}
                        </h4>
                        <p className="mt-1 text-sm text-cyan-200">
                          {experience.role}
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.16em] text-blue-50/72">
                      <CalendarDays className="h-3.5 w-3.5" />
                      {experience.duration}
                    </span>
                  </div>

                  <p className="mt-6 text-sm leading-7 text-blue-50/72">
                    {experience.description}
                  </p>

                  <ul className="mt-6 flex flex-wrap gap-2" aria-label="Selected products">
                    {experience.achievements.map((achievement) => (
                      <li
                        key={achievement.company}
                        className="rounded-full bg-white/[0.055] px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-blue-50/68"
                      >
                        {achievement.company}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
