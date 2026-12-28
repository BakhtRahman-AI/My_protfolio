import ContactActions from "@/components/ContactActions";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { links } from "@/lib/links";
import { FaGithub } from "react-icons/fa";
import {
  LuArrowUpRight,
  LuBriefcase,
  LuMapPin,
  LuMessageSquare,
  LuPhone,
} from "react-icons/lu";

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="bg-grid mask-fade-b absolute inset-0 opacity-40" />
        <div className="absolute left-1/2 top-1/3 h-[420px] w-[820px] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/[0.08] blur-[130px]" />
      </div>

      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_0.95fr] lg:gap-16">
          {/* Details */}
          <Reveal>
            <SectionHeading
              index="05"
              eyebrow="Contact"
              title={
                <>
                  Let’s build something{" "}
                  <span className="text-gradient">intelligent</span>.
                </>
              }
              description="I’m always open to discussing AI, new projects or opportunities. Whether you have a role, a freelance brief or just an idea — reach out and let’s talk."
            />

            <div className="mt-9 space-y-4">
              {/* Phone / WhatsApp */}
              <div className="card p-5 sm:p-6">
                <div className="flex items-start gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-emerald-400/20 bg-emerald-400/10 text-emerald-300">
                    <LuPhone className="size-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500">
                      Phone · WhatsApp
                    </p>
                    <a
                      href={links.tel}
                      className="mt-1 block font-display text-xl font-semibold tracking-tight text-slate-50 transition-colors duration-200 hover:text-cyan-300"
                    >
                      {links.phoneDisplay}
                    </a>
                    <p className="mt-1 text-sm text-slate-400">
                      Fastest way to reach me — calls and WhatsApp welcome.
                    </p>
                  </div>
                </div>
                <div className="mt-5">
                  <ContactActions />
                </div>
              </div>

              {/* GitHub */}
              <a
                href={links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="card card-hover group flex items-center gap-4 p-5 sm:p-6"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.05] text-slate-100">
                  <FaGithub className="size-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500">
                    GitHub
                  </span>
                  <span className="mt-1 block truncate font-display text-base font-semibold text-slate-50">
                    {links.githubHandle}
                  </span>
                </span>
                <LuArrowUpRight
                  className="size-5 shrink-0 text-slate-500 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300"
                  aria-hidden="true"
                />
              </a>

              {/* Quick facts */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="card flex items-center gap-3 p-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300">
                    <LuMapPin className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
                      Based in
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-slate-100">
                      Pakistan
                    </p>
                  </div>
                </div>
                <div className="card flex items-center gap-3 p-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-indigo-400/20 bg-indigo-400/10 text-indigo-300">
                    <LuBriefcase className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
                      Availability
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-slate-100">
                      Roles · Freelance
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={120} className="min-w-0">
            <div className="card relative overflow-hidden p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-20 size-56 rounded-full bg-indigo-500/10 blur-3xl"
              />
              <div className="flex items-center gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300">
                  <LuMessageSquare className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-slate-50">
                    Send a quick message
                  </h3>
                  <p className="text-sm text-slate-400">
                    Goes straight to my WhatsApp.
                  </p>
                </div>
              </div>
              <div className="mt-7">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
