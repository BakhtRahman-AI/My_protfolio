import { links, navItems } from "@/lib/links";
import { FaGithub, FaWhatsapp } from "react-icons/fa6";
import { LuPhone } from "react-icons/lu";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] bg-ink/60">
      <div className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <a href="#home" className="flex items-center gap-3 self-start">
            <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-cyan-400 via-sky-400 to-indigo-500 font-display text-sm font-bold text-ink">
              BR
            </span>
            <span>
              <span className="block font-display text-[15px] font-semibold text-slate-50">
                Bakht Rahman
              </span>
              <span className="block text-xs text-slate-500">
                AI Engineer &amp; Full-Stack Developer
              </span>
            </span>
          </a>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-400">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="transition-colors duration-200 hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2 self-start md:self-auto">
            <a
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="grid size-10 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-slate-300 transition-all duration-300 hover:border-cyan-400/40 hover:text-white"
            >
              <FaGithub className="size-4" aria-hidden="true" />
            </a>
            <a
              href={links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="grid size-10 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-slate-300 transition-all duration-300 hover:border-emerald-400/40 hover:text-emerald-300"
            >
              <FaWhatsapp className="size-[17px]" aria-hidden="true" />
            </a>
            <a
              href={links.tel}
              aria-label="Call Bakht Rahman"
              className="grid size-10 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-slate-300 transition-all duration-300 hover:border-cyan-400/40 hover:text-white"
            >
              <LuPhone className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-white/[0.06] pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Bakht Rahman. All rights reserved.</p>
          <p>Built with Next.js, Tailwind CSS &amp; react-icons.</p>
        </div>
      </div>
    </footer>
  );
}
