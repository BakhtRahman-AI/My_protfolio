import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { featuredProject, secondaryProjects } from "@/lib/data";
import { links } from "@/lib/links";
import { FaGithub, FaLeaf } from "react-icons/fa";
import {
  LuArrowRight,
  LuArrowUpRight,
  LuCircleCheck,
  LuScanEye,
} from "react-icons/lu";

const signalBars = [82, 58, 93, 41, 70, 88, 52, 76, 64, 90];

export default function Projects() {
  const featured = featuredProject;
  const FeaturedIcon = featured.icon;

  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 -z-10 h-[420px] w-[720px] max-w-full -translate-x-1/2 rounded-full bg-indigo-500/[0.07] blur-[130px]"
      />
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              index="03"
              eyebrow="Selected work"
              title={
                <>
                  Featured <span className="text-gradient">projects</span>
                </>
              }
              description="Things I’ve built across AI, fintech and education — each one focused on solving a real problem."
            />
            <a
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors duration-300 hover:border-cyan-400/40 hover:text-white sm:self-auto"
            >
              <FaGithub className="size-4" aria-hidden="true" />
              All repositories
              <LuArrowUpRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </Reveal>

        {/* Featured project */}
        <Reveal className="mt-12">
          <article className="card card-hover overflow-hidden lg:grid lg:grid-cols-[0.9fr_1.1fr]">
            {/* Visual */}
            <div className="relative min-h-[260px] overflow-hidden border-b border-white/[0.06] bg-gradient-to-br from-emerald-500/20 via-teal-500/10 to-cyan-500/10 p-7 sm:p-8 lg:min-h-full lg:border-b-0 lg:border-r">
              <div
                aria-hidden="true"
                className="bg-dots absolute inset-0 opacity-30"
              />
              <div
                aria-hidden="true"
                className="absolute -right-16 -top-16 size-64 rounded-full bg-emerald-400/20 blur-3xl"
              />
              <FeaturedIcon
                className="absolute -bottom-10 -right-6 size-56 rotate-[-15deg] text-emerald-300/10"
                aria-hidden="true"
              />

              <div className="relative flex h-full flex-col justify-between gap-10">
                <div className="flex items-center justify-between gap-3">
                  <span className="pill border-emerald-400/25 bg-emerald-400/10 text-emerald-200">
                    <FaLeaf className="size-3" aria-hidden="true" />
                    Featured
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-200/70">
                    Computer Vision
                  </span>
                </div>

                {/* Pipeline preview */}
                <div className="rounded-2xl border border-white/10 bg-ink/60 p-4 backdrop-blur-sm">
                  <div className="flex items-center gap-3">
                    <div className="grid size-10 shrink-0 place-items-center rounded-xl border border-emerald-400/20 bg-emerald-400/15 text-emerald-300">
                      <LuScanEye className="size-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
                        Pipeline
                      </p>
                      <p className="truncate text-sm font-medium text-slate-100">
                        Leaf image → Disease prediction
                      </p>
                    </div>
                  </div>
                  <div
                    className="mt-4 flex h-8 items-end gap-1.5"
                    aria-hidden="true"
                  >
                    {signalBars.map((value, index) => (
                      <span
                        key={index}
                        className="flex-1 rounded-full bg-gradient-to-t from-emerald-400/30 to-cyan-300/80"
                        style={{ height: `${Math.round(value / 4)}px` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="flex flex-col p-7 sm:p-9">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-300/90">
                {featured.category}
              </p>
              <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
                {featured.title}
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-400">
                {featured.description}
              </p>

              <ul className="mt-6 space-y-2.5 text-sm text-slate-300">
                {featured.focus.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <LuCircleCheck
                      className="size-4 shrink-0 text-emerald-300"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-8">
                <div className="flex flex-wrap gap-2">
                  {featured.stack.map((tech) => (
                    <span key={tech} className="pill">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-7">
                  <a
                    href={featured.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 rounded-full bg-slate-50 px-5 py-2.5 text-sm font-semibold text-ink transition-all duration-300 hover:bg-cyan-200 hover:shadow-[0_0_32px_-8px_rgba(34,211,238,0.7)]"
                  >
                    View repository
                    <LuArrowUpRight
                      className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </div>
          </article>
        </Reveal>

        {/* Secondary projects */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {secondaryProjects.map((project, index) => {
            const Icon = project.icon;
            return (
              <Reveal key={project.title} delay={index * 110}>
                <article className="card card-hover flex h-full flex-col overflow-hidden">
                  {/* Visual */}
                  <div
                    className={`relative h-44 overflow-hidden border-b border-white/[0.06] bg-gradient-to-br p-5 ${project.theme.surface}`}
                  >
                    <div
                      aria-hidden="true"
                      className="bg-dots absolute inset-0 opacity-25"
                    />
                    <Icon
                      className={`absolute -bottom-7 -right-5 size-40 ${project.theme.watermark}`}
                      aria-hidden="true"
                    />
                    <div className="relative flex h-full flex-col justify-between">
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${project.theme.badge}`}
                        >
                          {project.category}
                        </span>
                        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500">
                          {String(index + 2).padStart(2, "0")}
                        </span>
                      </div>
                      <div
                        className={`grid size-12 place-items-center rounded-2xl border backdrop-blur-sm ${project.theme.iconBox}`}
                      >
                        <Icon className="size-6" aria-hidden="true" />
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <h3 className="font-display text-xl font-semibold tracking-tight text-slate-50">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-400">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span key={tech} className="pill">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto pt-7">
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition-colors duration-200 hover:text-cyan-200"
                      >
                        View repository
                        <LuArrowRight
                          className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
