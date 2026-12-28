import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { facts, highlights } from "@/lib/data";
import { LuTerminal } from "react-icons/lu";

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* Narrative */}
          <Reveal>
            <SectionHeading
              index="01"
              eyebrow="About me"
              title={
                <>
                  Engineer by training,{" "}
                  <span className="text-gradient">builder</span> by instinct.
                </>
              }
              description="I’m Bakht Rahman — an AI Engineer and graduate of Riphah International University. I pair strong full-stack development skills with deep knowledge of machine learning and large language models to build practical, end-to-end AI products."
            />

            <p className="mt-5 text-base leading-relaxed text-slate-400">
              From data and model to a deployed application, I enjoy owning the
              whole journey — designing clean interfaces, building reliable
              backends and making the intelligence inside actually useful.
            </p>

            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              {highlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 transition-colors duration-300 hover:border-white/[0.14] hover:bg-white/[0.035]"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`grid size-9 shrink-0 place-items-center rounded-xl border ${item.accent}`}
                      >
                        <Icon className="size-[18px]" aria-hidden="true" />
                      </span>
                      <h3 className="font-display text-[15px] font-semibold text-slate-50">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-400">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </Reveal>

          {/* At a glance */}
          <Reveal delay={120}>
            <div className="card relative overflow-hidden p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-24 size-56 rounded-full bg-cyan-500/10 blur-3xl"
              />
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-300/80">
                    Profile
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-semibold text-slate-50">
                    At a glance
                  </h3>
                </div>
                <span className="grid size-11 place-items-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300">
                  <LuTerminal className="size-5" aria-hidden="true" />
                </span>
              </div>

              <dl className="mt-7 space-y-5">
                {facts.map((fact) => {
                  const Icon = fact.icon;
                  return (
                    <div
                      key={fact.label}
                      className="flex items-start gap-4 border-b border-white/[0.06] pb-5 last:border-0 last:pb-0"
                    >
                      <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-white/[0.06] bg-white/[0.04] text-cyan-300">
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500">
                          {fact.label}
                        </dt>
                        <dd className="mt-1 text-[15px] font-medium leading-snug text-slate-100">
                          {fact.value}
                        </dd>
                        {fact.sub ? (
                          <dd className="mt-0.5 text-[13px] text-slate-400">
                            {fact.sub}
                          </dd>
                        ) : null}
                      </div>
                    </div>
                  );
                })}
              </dl>

              <div className="mt-7 flex items-center gap-3 rounded-xl border border-emerald-400/15 bg-emerald-400/[0.06] px-4 py-3 text-sm text-emerald-200/90">
                <span className="relative flex size-2 shrink-0">
                  <span className="animate-pulse-ring absolute inline-flex size-full rounded-full bg-emerald-400" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
                </span>
                Open to AI engineering roles, freelance work &amp;
                collaborations
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
