import type { ReactNode } from "react";
import {
  LuArrowRight,
  LuArrowUpRight,
  LuBot,
  LuEye,
  LuFileCode2,
} from "react-icons/lu";
import { FaGithub, FaWhatsapp } from "react-icons/fa6";
import { links } from "@/lib/links";

/* ------------------------------------------------------------------ */
/*  Syntax-highlighted "engineer.py" card                              */
/* ------------------------------------------------------------------ */

type CodeLine = {
  no: number;
  content: ReactNode;
};

const kw = "text-violet-300";
const fn = "text-sky-300";
const str = "text-emerald-300";
const cls = "text-cyan-200";
const dec = "text-amber-300/90";
const num = "text-orange-300";

const codeLines: CodeLine[] = [
  {
    no: 1,
    content: (
      <>
        <span className={kw}>from</span> dataclasses{" "}
        <span className={kw}>import</span> dataclass
      </>
    ),
  },
  {
    no: 2,
    content: (
      <>
        <span className={kw}>from</span> bakht <span className={kw}>import</span>{" "}
        <span className={fn}>train</span>, <span className={fn}>deploy</span>
      </>
    ),
  },
  { no: 3, content: <>&nbsp;</> },
  {
    no: 4,
    content: (
      <>
        <span className={dec}>@dataclass</span>
      </>
    ),
  },
  {
    no: 5,
    content: (
      <>
        <span className={kw}>class</span> <span className={cls}>BakhtRahman</span>:
      </>
    ),
  },
  {
    no: 6,
    content: (
      <>
        {"    "}role: <span className={cls}>str</span> ={" "}
        <span className={str}>&quot;AI Engineer &amp; Full-Stack Dev&quot;</span>
      </>
    ),
  },
  {
    no: 7,
    content: (
      <>
        {"    "}stack = [<span className={str}>&quot;Python&quot;</span>,{" "}
        <span className={str}>&quot;React&quot;</span>,{" "}
        <span className={str}>&quot;Node.js&quot;</span>]
      </>
    ),
  },
  {
    no: 8,
    content: (
      <>
        {"    "}focus = [<span className={str}>&quot;LLMs&quot;</span>,{" "}
        <span className={str}>&quot;RAG&quot;</span>,{" "}
        <span className={str}>&quot;AI Agents&quot;</span>]
      </>
    ),
  },
  { no: 9, content: <>&nbsp;</> },
  {
    no: 10,
    content: (
      <>
        {"    "}
        <span className={kw}>def</span> <span className={fn}>build</span>(self,
        idea: <span className={cls}>Idea</span>) -&gt;{" "}
        <span className={cls}>Product</span>:
      </>
    ),
  },
  {
    no: 11,
    content: (
      <>
        {"        "}model = <span className={fn}>train</span>(idea.data, epochs=
        <span className={num}>10</span>)
      </>
    ),
  },
  {
    no: 12,
    content: (
      <>
        {"        "}app = <span className={fn}>ship</span>(model,
        stack=self.stack)
      </>
    ),
  },
  {
    no: 13,
    content: (
      <>
        {"        "}
        <span className={kw}>return</span> <span className={fn}>deploy</span>
        (app)
        <span
          className="animate-blink ml-1 inline-block h-[1.05em] w-[7px] translate-y-[2px] bg-cyan-300"
          aria-hidden="true"
        />
      </>
    ),
  },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden pb-16 pt-32 sm:pb-24 sm:pt-40"
    >
      {/* Ambient background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid mask-radial absolute inset-0 opacity-70" />
        <div className="animate-glow absolute -top-40 left-1/2 h-[540px] w-[540px] -translate-x-[90%] rounded-full bg-cyan-500/20 blur-[130px]" />
        <div className="animate-glow absolute right-[-12%] top-10 h-[500px] w-[500px] rounded-full bg-indigo-500/20 blur-[140px] [animation-delay:-7s]" />
        <div className="absolute bottom-[-15%] left-[8%] h-[380px] w-[380px] rounded-full bg-emerald-500/10 blur-[120px]" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        {/* ------------------------------ Copy ------------------------------ */}
        <div className="relative z-10">
          <div className="animate-rise inline-flex items-center gap-2.5 rounded-full border border-emerald-400/20 bg-emerald-400/[0.07] px-3.5 py-1.5 text-xs font-medium text-emerald-200/90 sm:text-[13px]">
            <span className="relative flex size-2">
              <span className="animate-pulse-ring absolute inline-flex size-full rounded-full bg-emerald-400" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            Available for AI engineering roles &amp; freelance work
          </div>

          <p className="animate-rise mt-7 text-sm font-medium tracking-wide text-slate-400 [animation-delay:80ms] sm:text-[15px]">
            Hi, I&apos;m{" "}
            <span className="font-semibold text-cyan-300">Bakht Rahman</span> —
            AI Engineer &amp; Full-Stack Developer
          </p>

          <h1 className="animate-rise mt-4 font-display text-4xl font-semibold leading-[1.06] tracking-tight text-slate-50 [animation-delay:140ms] sm:text-5xl lg:text-[3.55rem]">
            I build <span className="text-gradient">intelligent products</span>{" "}
            that solve real-world problems.
          </h1>

          <p className="animate-rise mt-6 max-w-xl text-base leading-relaxed text-slate-400 [animation-delay:200ms] sm:text-[17px]">
            I combine full-stack development with machine learning and large
            language models to ship practical, end-to-end AI products — from
            data and model to a deployed application.
          </p>

          <div className="animate-rise mt-9 flex flex-col gap-3 [animation-delay:260ms] sm:flex-row sm:items-center">
            <a
              href="#projects"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400 px-6 py-3.5 text-sm font-semibold text-ink transition-all duration-300 hover:shadow-[0_0_40px_-8px_rgba(34,211,238,0.8)]"
            >
              Explore my work
              <LuArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur transition-all duration-300 hover:border-cyan-400/40 hover:bg-white/[0.06]"
            >
              Get in touch
              <LuArrowUpRight
                className="size-4 text-cyan-300"
                aria-hidden="true"
              />
            </a>

            <div className="mt-1 flex items-center gap-2 sm:ml-2 sm:mt-0">
              <a
                href={links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Bakht Rahman on GitHub"
                className="grid size-11 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-slate-300 transition-all duration-300 hover:border-cyan-400/40 hover:text-white"
              >
                <FaGithub className="size-[18px]" aria-hidden="true" />
              </a>
              <a
                href={links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Bakht Rahman on WhatsApp"
                className="grid size-11 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-slate-300 transition-all duration-300 hover:border-emerald-400/40 hover:text-emerald-300"
              >
                <FaWhatsapp className="size-[19px]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* ------------------------------ Visual ------------------------------ */}
        <div className="animate-rise relative mx-auto w-full min-w-0 max-w-[520px] [animation-delay:220ms]">
          <div
            aria-hidden="true"
            className="absolute -inset-8 -z-10 rounded-[2.75rem] bg-gradient-to-tr from-cyan-500/15 via-indigo-500/10 to-emerald-500/15 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="bg-dots absolute -bottom-8 -right-6 -z-10 size-28 opacity-40"
          />

          <div className="animate-float-slow">
            <div className="code-window overflow-hidden">
              {/* Window bar */}
              <div className="flex items-center justify-between border-b border-white/[0.07] bg-white/[0.02] px-4 py-3">
                <div className="flex items-center gap-2" aria-hidden="true">
                  <span className="size-3 rounded-full bg-rose-400/80" />
                  <span className="size-3 rounded-full bg-amber-400/80" />
                  <span className="size-3 rounded-full bg-emerald-400/80" />
                </div>
                <span className="flex items-center gap-1.5 font-mono text-xs text-slate-400">
                  <LuFileCode2 className="size-3.5" aria-hidden="true" />
                  engineer.py
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-600">
                  python
                </span>
              </div>

              {/* Code */}
              <div
                className="overflow-x-auto p-4 font-mono text-[12px] leading-[1.75] text-slate-300 sm:p-5 sm:text-[13px]"
                role="img"
                aria-label="Python code describing Bakht Rahman as an AI Engineer and Full-Stack Developer who builds and deploys AI products."
              >
                <pre className="m-0">
                  <code>
                    {codeLines.map((line) => (
                      <span key={line.no} className="flex">
                        <span
                          className="mr-4 w-5 shrink-0 select-none text-right text-slate-600"
                          aria-hidden="true"
                        >
                          {line.no}
                        </span>
                        <span className="whitespace-pre">{line.content}</span>
                      </span>
                    ))}
                  </code>
                </pre>
              </div>

              {/* Window footer */}
              <div className="flex items-center justify-end gap-4 border-t border-white/[0.07] bg-white/[0.015] px-4 py-2.5 font-mono text-[11px]">
                <span className="hidden text-slate-500 sm:inline">
                  main · UTF-8
                </span>
                <span className="flex items-center gap-2 text-emerald-300/90">
                  <span
                    className="size-1.5 rounded-full bg-emerald-400"
                    aria-hidden="true"
                  />
                  all checks passed
                </span>
              </div>
            </div>
          </div>

          {/* Floating badges */}
          <div className="animate-float absolute -right-3 -top-7 hidden items-center gap-3 rounded-2xl border border-white/10 bg-panel/90 px-3.5 py-2.5 shadow-[0_18px_50px_-18px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:-right-4 sm:flex">
            <span className="grid size-9 place-items-center rounded-xl border border-indigo-400/25 bg-indigo-400/15 text-indigo-200">
              <LuBot className="size-[18px]" aria-hidden="true" />
            </span>
            <span className="leading-tight">
              <span className="block text-[13px] font-semibold text-slate-50">
                LLMs &amp; RAG
              </span>
              <span className="block text-[11px] text-slate-400">
                Chatbots · AI agents
              </span>
            </span>
          </div>

          <div className="animate-float-slow absolute -bottom-6 -left-3 hidden items-center gap-3 rounded-2xl border border-white/10 bg-panel/90 px-3.5 py-2.5 shadow-[0_18px_50px_-18px_rgba(0,0,0,0.9)] backdrop-blur-xl [animation-delay:-4s] sm:-left-4 sm:flex">
            <span className="grid size-9 place-items-center rounded-xl border border-emerald-400/25 bg-emerald-400/15 text-emerald-200">
              <LuEye className="size-[18px]" aria-hidden="true" />
            </span>
            <span className="leading-tight">
              <span className="block text-[13px] font-semibold text-slate-50">
                Computer Vision
              </span>
              <span className="block text-[11px] text-slate-400">
                Image classification
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
