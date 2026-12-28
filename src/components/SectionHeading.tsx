import type { ReactNode } from "react";

type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
};

export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-cyan-300/90">
        <span className="text-slate-500">{index}</span>
        <span
          className="h-px w-8 bg-gradient-to-r from-cyan-400/80 to-transparent"
          aria-hidden="true"
        />
        <span>{eyebrow}</span>
      </div>
      <h2 className="mt-5 font-display text-3xl font-semibold leading-[1.12] tracking-tight text-slate-50 sm:text-4xl lg:text-[2.65rem]">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-[17px]">
          {description}
        </p>
      ) : null}
    </div>
  );
}
