"use client";

import { useEffect, useRef, useState } from "react";
import { LuCheck, LuCopy, LuPhone } from "react-icons/lu";
import { FaWhatsapp } from "react-icons/fa6";
import { links } from "@/lib/links";

export default function ContactActions() {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  async function copyNumber() {
    try {
      await navigator.clipboard.writeText(links.phoneDisplay);
      setCopied(true);
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <a
        href={links.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full bg-emerald-400/90 px-4 py-2 text-sm font-semibold text-emerald-950 transition-all duration-300 hover:bg-emerald-300 hover:shadow-[0_0_28px_-8px_rgba(52,211,153,0.8)]"
      >
        <FaWhatsapp className="size-4" aria-hidden="true" />
        WhatsApp me
      </a>

      <a
        href={links.tel}
        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-cyan-400/40 hover:bg-white/[0.07]"
      >
        <LuPhone className="size-4 text-cyan-300" aria-hidden="true" />
        Call now
      </a>

      <button
        type="button"
        onClick={copyNumber}
        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:border-cyan-400/40 hover:bg-white/[0.07]"
        aria-label="Copy phone number"
      >
        {copied ? (
          <>
            <LuCheck className="size-4 text-emerald-300" aria-hidden="true" />
            Copied
          </>
        ) : (
          <>
            <LuCopy className="size-4 text-slate-400" aria-hidden="true" />
            Copy number
          </>
        )}
      </button>
    </div>
  );
}
