import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, GitBranch, Star } from "lucide-react";
import type { GithubProject } from "@/lib/github-projects";
import Reveal from "@/components/story/Reveal";

interface GithubProjectsSectionProps {
  projects: readonly GithubProject[];
}

const formatDate = (date: string) =>
  new Intl.DateTimeFormat("en", { month: "short", day: "numeric" }).format(
    new Date(date),
  );

export default function GithubProjectsSection({
  projects,
}: GithubProjectsSectionProps) {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="bg-[#f7ecda] text-[#172034]"
    >
      <div className="relative flex min-h-[84svh] items-center overflow-hidden px-4 py-28 sm:px-6 lg:px-8">
        <Image
          src="/rajat-idea-library.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[64%_center]"
        />
        <div
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(250,241,224,0.98)_0%,rgba(250,241,224,0.92)_34%,rgba(250,241,224,0.25)_58%,transparent_78%),linear-gradient(0deg,#f7ecda_0%,transparent_32%)]"
          aria-hidden="true"
        />

        <div className="relative mx-auto w-full max-w-[1360px]">
          <Reveal className="max-w-xl">
            <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.28em] text-[#a64d1f]">
              Selected work · Open source
            </p>
            <h2
              id="work-title"
              className="mt-6 text-balance text-5xl font-semibold leading-[0.92] tracking-[-0.06em] sm:text-7xl"
            >
              Ideas become useful when they{" "}
              <span className="text-[#c95520]">leave the notebook.</span>
            </h2>
            <p className="mt-6 max-w-lg text-pretty text-base leading-8 text-[#263249]/72">
              My latest 2026 projects explore the infrastructure mobile teams
              need as AI becomes part of the product—small, composable, tested,
              and open to inspect.
            </p>
            <a
              href="https://github.com/rajatslakhina?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="studio-action studio-action-primary mt-8"
            >
              View GitHub
              <GitBranch className="h-4 w-4" />
            </a>
          </Reveal>
        </div>
      </div>

      <div className="px-4 pb-28 sm:px-6 sm:pb-36 lg:px-8">
        <div className="mx-auto max-w-[1360px]">
          <div className="mb-9 flex flex-col justify-between gap-4 border-b border-[#172034]/10 pb-7 sm:flex-row sm:items-end">
            <h3 className="text-3xl font-semibold tracking-[-0.045em] sm:text-5xl">
              Current experiments.
            </h3>
            <p className="max-w-md text-sm leading-7 text-[#263249]/78">
              Live repositories from this year, linked directly to source.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {projects.slice(0, 6).map((project, index) => (
              <Reveal key={project.name} delay={index * 0.05}>
                <article className="group flex h-full min-h-[310px] flex-col rounded-[1.75rem] border border-[#172034]/10 bg-[#fffaf0]/80 p-6 shadow-[0_24px_60px_rgba(94,65,37,0.07)] transition-all duration-500 hover:-translate-y-1 hover:bg-[#fffaf0]">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[8px] font-semibold uppercase tracking-[0.2em] text-[#a64d1f]">
                      Project {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-[#263249]/72">
                      {formatDate(project.createdAt)} · 2026
                    </span>
                  </div>

                  <h4 className="mt-10 text-2xl font-semibold tracking-[-0.035em] transition-colors group-hover:text-[#c95520]">
                    {project.title}
                  </h4>
                  <p className="mt-4 flex-1 text-sm leading-7 text-[#263249]/78">
                    {project.description}
                  </p>

                  <div className="mt-7 flex items-center justify-between border-t border-[#172034]/10 pt-5">
                    <div className="flex items-center gap-3 font-mono text-[8px] uppercase tracking-[0.14em] text-[#263249]/75">
                      <span>{project.language}</span>
                      {project.stars > 0 && (
                        <span className="flex items-center gap-1">
                          <Star className="h-3 w-3" />
                          {project.stars}
                        </span>
                      )}
                    </div>
                    <Link
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title} on GitHub`}
                      className="grid h-10 w-10 place-items-center rounded-full border border-[#172034]/12 text-[#263249]/65 transition-all hover:border-[#c95520]/40 hover:bg-[#c95520] hover:text-white"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
