import { experience } from "@/lib/data";

const impactPoints = [
  {
    metric: "15+",
    label: "Applications Shipped",
    note: "Mobile and web, production-deployed",
  },
  {
    metric: "5",
    label: "Industries Served",
    note: "Fintech, ERP, Logistics, AgriTech, EdTech",
  },
  {
    metric: "3",
    label: "Platform Targets",
    note: "iOS, Android, and Web — from a single codebase where possible",
  },
  {
    metric: "∞",
    label: "Uptime Obsession",
    note: "Built systems that keep running when it matters",
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-24 md:py-32 relative">
      <div className="absolute inset-0 bg-[#111118]/40" />
      <div className="relative max-w-6xl mx-auto px-6">
        {/* Section label */}
        <div className="flex items-center gap-3 mb-14">
          <span className="font-mono text-jade text-xs tracking-[0.2em]">04 /</span>
          <span className="text-ghost text-sm tracking-widest uppercase font-medium">
            Experience & Impact
          </span>
          <div className="flex-1 h-px bg-white/5" />
        </div>

        <h2 className="font-display text-4xl md:text-5xl font-bold text-white leading-tight mb-16">
          Seven years of{" "}
          <span className="gradient-text">building in the wild.</span>
        </h2>

        {/* Impact metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
          {impactPoints.map((pt) => (
            <div
              key={pt.label}
              className="glass rounded-xl p-5 border border-white/5 hover:border-jade/20 transition-all duration-300 group"
            >
              <div className="font-display text-3xl md:text-4xl font-bold text-jade mb-2">
                {pt.metric}
              </div>
              <div className="text-white text-sm font-semibold mb-1">{pt.label}</div>
              <div className="text-ghost text-xs">{pt.note}</div>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-white/5 ml-[11px] hidden md:block" />
          <div className="space-y-10">
            {experience.map((exp, i) => (
              <div key={i} className="md:pl-10 relative">
                <div className="hidden md:block absolute left-0 top-1.5 w-6 h-6 rounded-full border border-jade/40 bg-jade/10 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-jade" />
                </div>

                <div className="glass rounded-xl p-6 border border-white/5 hover:border-jade/15 transition-all duration-300">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                    <div>
                      <h3 className="font-display text-white font-bold text-lg">
                        {exp.role}
                      </h3>
                      <span className="text-jade text-sm">{exp.company}</span>
                    </div>
                    <span className="font-mono text-ghost text-xs bg-white/4 px-3 py-1 rounded-full">
                      {exp.period}
                    </span>
                  </div>

                  <p className="text-ghost text-sm leading-relaxed mb-4">
                    {exp.description}
                  </p>

                  <ul className="space-y-1.5">
                    {exp.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2 text-sm text-ghost-light"
                      >
                        <span className="text-jade mt-0.5 text-xs flex-shrink-0">▸</span>
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
