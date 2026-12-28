import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { currentlyLearning, journey } from "@/lib/data";
import { links } from "@/lib/links";
import { FaGithub } from "react-icons/fa";
import { LuArrowUpRight, LuSparkles } from "react-icons/lu";

export default function Journey() {
  return (
    <section id="journey" className="relative py-24 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="04"
            eyebrow="Journey"
            title={
              <>
                Education &amp;{" "}
                <span className="text-gradient">continuous learning</span>
              </>
            }
            description="A degree in computing, a habit of shipping real products, and a steady push into the frontier of AI."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          {/* Timeline */}
          <ol className="space-y-8 border-l border-white/[0.08] pl-7 sm:pl-8">
            {journey.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={index * 90}>
                  <li className="relative">
                    <span className="absolute -left-[2.75rem] top-0.5 grid size-8 place-items-center rounded-full border border-cyan-400/30 bg-ink text-cyan-300 shadow-[0_0_20px_-4px_rgba(34,211,238,0.6)] sm:-left-[3rem]">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-300/80">
                      {item.period}
                    </span>
                    <h3 className="mt-1.5 font-display text-lg font-semibold text-slate-50">
                      {item.title}
                    </h3>
                    {item.org ? (
                      <p className="mt-0.5 text-sm font-medium text-slate-300">
                        {item.org}
                      </p>
                    ) : null}
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {item.description}
                    </p>
                  </li>
                </Reveal>
              );
            })}
          </ol>

          {/* Side cards */}
          <div className="space-y-6">
            <Reveal delay={100}>
              <div className="card relative overflow-hidden p-6 sm:p-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-20 size-52 rounded-full bg-violet-500/10 blur-3xl"
                />
                <div className="flex items-center gap-3">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-violet-400/20 bg-violet-400/10 text-violet-300">
                    <LuSparkles className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-violet-300/80">
                      Next up
                    </p>
                    <h3 className="mt-0.5 font-display text-lg font-semibold text-slate-50">
                      Currently learning
                    </h3>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-400">
                  Deepening my knowledge through advanced AI courses, with a
                  focus on:
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {currentlyLearning.map((topic) => (
                    <li key={topic} className="pill">
                      <span
                        className="size-1.5 rounded-full bg-violet-300/80"
                        aria-hidden="true"
                      />
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={180}>
              <a
                href={links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="card card-hover group flex items-center gap-4 p-6 sm:p-7"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-white/10 bg-white/[0.05] text-slate-100">
                  <FaGithub className="size-6" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-base font-semibold text-slate-50">
                    More on GitHub
                  </span>
                  <span className="mt-1 block truncate text-sm text-slate-400">
                    Projects, experiments &amp; code — {links.githubHandle}
                  </span>
                </span>
                <LuArrowUpRight
                  className="size-5 shrink-0 text-slate-500 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300"
                  aria-hidden="true"
                />
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
