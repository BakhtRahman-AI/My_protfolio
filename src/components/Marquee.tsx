const items = [
  "Python",
  "Machine Learning",
  "Deep Learning",
  "LLMs",
  "RAG",
  "AI Agents",
  "React",
  "React Native",
  "Node.js",
  "MySQL",
  "PostgreSQL",
  "MongoDB",
  "Computer Vision",
  "Data Visualization",
  "MLOps",
  "C++",
];

export default function Marquee() {
  return (
    <div className="marquee relative overflow-hidden border-y border-white/[0.06] bg-white/[0.015] py-5">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            className="flex shrink-0 items-center"
            aria-hidden={copy === 1 ? "true" : undefined}
          >
            {items.map((item) => (
              <li
                key={`${copy}-${item}`}
                className="flex items-center gap-8 px-4 font-display text-sm font-medium uppercase tracking-[0.18em] text-slate-400 sm:text-[15px]"
              >
                <span>{item}</span>
                <span className="text-cyan-400/60" aria-hidden="true">
                  ✦
                </span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
