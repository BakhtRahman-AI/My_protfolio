"use client";

import { useState, type FormEvent } from "react";
import { LuCheck, LuSend } from "react-icons/lu";
import { links } from "@/lib/links";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedName = name.trim() || "there";
    const text = `Hi Bakht! I'm ${trimmedName}.\n\n${message.trim()}`;
    const url = `${links.whatsapp}?text=${encodeURIComponent(text)}`;

    window.open(url, "_blank", "noopener,noreferrer");
    setSent(true);
    window.setTimeout(() => setSent(false), 4000);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate={false}>
      <div className="space-y-2">
        <label
          htmlFor="contact-name"
          className="block text-sm font-medium text-slate-200"
        >
          Your name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          maxLength={80}
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Jane Doe"
          className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-[15px] text-slate-100 placeholder:text-slate-600 transition-colors focus:border-cyan-400/60 focus:bg-white/[0.05] focus:outline-none"
        />
      </div>

      <div className="space-y-2">
        <label
          htmlFor="contact-message"
          className="block text-sm font-medium text-slate-200"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          maxLength={1200}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Tell me about your project, role or idea…"
          className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-[15px] text-slate-100 placeholder:text-slate-600 transition-colors focus:border-cyan-400/60 focus:bg-white/[0.05] focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400 px-5 py-3.5 text-sm font-semibold text-ink transition-all duration-300 hover:shadow-[0_0_36px_-8px_rgba(34,211,238,0.75)] sm:w-auto"
      >
        {sent ? (
          <>
            <LuCheck className="size-4" aria-hidden="true" />
            WhatsApp opened
          </>
        ) : (
          <>
            <LuSend
              className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
            Send via WhatsApp
          </>
        )}
      </button>

      <p className="text-xs leading-relaxed text-slate-500">
        This opens WhatsApp with your message pre-filled. Nothing is stored on
        this site.
      </p>
    </form>
  );
}
