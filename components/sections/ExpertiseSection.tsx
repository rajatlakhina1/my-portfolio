import { Box, BrainCircuit, Code2, Users } from "lucide-react";
import Reveal from "@/components/story/Reveal";

const EXPERTISE = [
  {
    icon: Code2,
    name: "Mobile systems",
    note: "Deep craft",
    skills: ["Swift 6", "SwiftUI", "UIKit", "Concurrency", "Core Data"],
  },
  {
    icon: Box,
    name: "Architecture",
    note: "Product scale",
    skills: ["Modular design", "MVVM-C", "TCA", "Observability", "Resilience"],
  },
  {
    icon: BrainCircuit,
    name: "AI engineering",
    note: "Active practice",
    skills: ["LLM gateways", "Agent loops", "Evals", "Semantic cache", "On-device AI"],
  },
  {
    icon: Users,
    name: "Technical leadership",
    note: "10+ years",
    skills: ["Team design", "Mentoring", "Strategy", "Delivery", "Stakeholders"],
  },
] as const;

export default function ExpertiseSection() {
  return (
    <section
      id="expertise"
      aria-labelledby="expertise-title"
      className="relative overflow-hidden bg-[#efe2c8] px-4 py-28 text-[#172034] sm:px-6 sm:py-36 lg:px-8"
    >
      <div
        className="absolute right-[-12rem] top-[-12rem] h-[34rem] w-[34rem] rounded-full bg-orange-300/20 blur-[100px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-[1360px]">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-[1fr_0.7fr] lg:items-end">
            <div>
              <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.28em] text-[#a64d1f]">
                Expertise · Working depth
              </p>
              <h2
                id="expertise-title"
                className="mt-6 max-w-4xl text-balance text-5xl font-semibold leading-[0.92] tracking-[-0.06em] sm:text-7xl"
              >
                Depth where the{" "}
                <span className="text-[#c95520]">product needs it.</span>
              </h2>
            </div>
            <p className="max-w-xl text-pretty text-base leading-8 text-[#263249]/70">
              Tools change. Good judgment holds. I work across the layers that
              matter most to mobile products: craft, architecture, intelligent
              features, and the team responsible for all three.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {EXPERTISE.map((category, index) => {
            const Icon = category.icon;
            return (
              <Reveal key={category.name} delay={index * 0.06}>
                <article className="group h-full rounded-[1.75rem] border border-[#172034]/10 bg-[#fffaf0]/75 p-7 shadow-[0_24px_60px_rgba(94,65,37,0.08)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:bg-[#fffaf0] sm:p-8">
                  <div className="flex items-start justify-between gap-5">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#172034] text-[#f1d7a6] shadow-lg">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-[8px] font-semibold uppercase tracking-[0.2em] text-[#a64d1f]">
                      {category.note}
                    </span>
                  </div>
                  <h3 className="mt-8 text-2xl font-semibold tracking-[-0.035em]">
                    {category.name}
                  </h3>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-full border border-[#172034]/8 bg-white/55 px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.13em] text-[#263249]/68"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
