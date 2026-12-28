import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { services, skillGroups } from "@/lib/data";

export default function Expertise() {
  return (
    <section id="expertise" className="relative py-24 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="02"
            eyebrow="Expertise"
            title={
              <>
                What I do —{" "}
                <span className="text-gradient-soft">from model to product</span>
              </>
            }
            description="Six areas where I turn ideas into working software: intelligence at the core, solid engineering around it."
          />
        </Reveal>

        {/* Services */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} delay={(index % 3) * 90}>
                <article className="card card-hover group flex h-full flex-col p-6">
                  <div
                    className={`inline-flex size-12 items-center justify-center self-start rounded-2xl border bg-gradient-to-br transition-transform duration-300 group-hover:scale-105 ${service.accent}`}
                  >
                    <Icon className="size-[22px]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-slate-50">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-400">
                    {service.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {service.tags.map((tag) => (
                      <span key={tag} className="pill">
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Tech stack */}
        <div className="mt-20 sm:mt-24">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-cyan-300/90">
                  <span
                    className="h-px w-8 bg-gradient-to-r from-cyan-400/80 to-transparent"
                    aria-hidden="true"
                  />
                  <span>Tech stack</span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
                  Tools I build with
                </h3>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-slate-400">
                A practical toolkit spanning languages, interfaces, backends,
                data stores and AI frameworks.
              </p>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group, index) => (
              <Reveal key={group.title} delay={(index % 3) * 80}>
                <div className="card h-full p-6">
                  <div className="flex items-center justify-between gap-3">
                    <h4 className="font-display text-base font-semibold text-slate-100">
                      {group.title}
                    </h4>
                    <span className="font-mono text-[11px] text-slate-600">
                      {String(group.skills.length).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    {group.description}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.skills.map((skill) => {
                      const Icon = skill.icon;
                      return (
                        <li
                          key={skill.name}
                          className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-[13px] font-medium text-slate-200 transition-colors duration-200 hover:border-cyan-400/30 hover:bg-white/[0.06]"
                        >
                          <Icon
                            className={`size-4 shrink-0 ${skill.color}`}
                            aria-hidden="true"
                          />
                          {skill.name}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
