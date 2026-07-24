import { Braces, Compass, ShieldCheck } from "lucide-react";
import Reveal from "@/components/story/Reveal";

const PRINCIPLES = [
  {
    icon: Compass,
    label: "Direction before velocity",
    detail: "Architecture is a decision system that helps teams move clearly.",
  },
  {
    icon: ShieldCheck,
    label: "Trust is part of the product",
    detail: "Reliability, privacy, and clarity belong in the first release.",
  },
  {
    icon: Braces,
    label: "Systems over heroics",
    detail: "Great teams scale through boundaries, feedback, and ownership.",
  },
] as const;

const METRICS = [
  { value: "10+", label: "years building mobile products" },
  { value: "50+", label: "engineers mentored" },
  { value: "5", label: "product domains" },
] as const;

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="origin-title"
      className="relative overflow-hidden bg-[#06142f] px-4 py-28 text-white sm:px-6 sm:py-36 lg:px-8"
    >
      <div
        className="absolute -left-52 top-24 h-[34rem] w-[34rem] rounded-full bg-cyan-400/[0.08] blur-[110px]"
        aria-hidden="true"
      />
      <div
        className="absolute -right-40 bottom-0 h-[28rem] w-[28rem] rounded-full bg-orange-400/[0.06] blur-[110px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1360px]">
        <div className="grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
          <Reveal>
            <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.28em] text-cyan-300">
              About · Engineering perspective
            </p>
            <h2
              id="origin-title"
              className="mt-6 max-w-4xl text-balance text-5xl font-semibold leading-[0.94] tracking-[-0.06em] sm:text-7xl"
            >
              Technology is at its best when{" "}
              <span className="text-cyan-300">complexity disappears.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="max-w-xl text-pretty text-lg leading-8 text-blue-50/72">
              I started by obsessing over how an interface feels. The work
              expanded into architecture, delivery, and engineering leadership:
              making the whole system easier to understand, safer to change,
              and better for the people using it.
            </p>
            <p className="mt-6 max-w-xl border-l border-cyan-300/40 pl-5 font-serif text-xl italic leading-8 text-white/90">
              “The best platform is invisible to its users and empowering to
              the people extending it.”
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid overflow-hidden rounded-[2rem] border border-cyan-100/10 bg-white/[0.035] backdrop-blur-xl md:grid-cols-3">
          {PRINCIPLES.map((principle, index) => {
            const Icon = principle.icon;
            return (
              <Reveal key={principle.label} delay={index * 0.07}>
                <article className="group h-full border-cyan-100/10 p-7 md:border-r md:p-9 md:last:border-r-0">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl border border-cyan-200/15 bg-cyan-300/[0.08] text-cyan-300 transition-transform duration-500 group-hover:-translate-y-1">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-7 text-xl font-semibold tracking-[-0.025em]">
                    {principle.label}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-blue-50/72">
                    {principle.detail}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {METRICS.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-white/[0.07] bg-black/10 px-6 py-5"
            >
              <p className="text-3xl font-semibold tracking-[-0.045em] text-cyan-300">
                {metric.value}
              </p>
              <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.18em] text-blue-50/70">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
