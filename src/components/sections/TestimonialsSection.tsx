import { testimonials } from "@/lib/data";

export default function TestimonialsSection() {
  return (
    <section className="py-24 md:py-32 relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section label */}
        <div className="flex items-center gap-3 mb-14">
          <span className="font-mono text-jade text-xs tracking-[0.2em]">05 /</span>
          <span className="text-ghost text-sm tracking-widest uppercase font-medium">
            Testimonials
          </span>
          <div className="flex-1 h-px bg-white/5" />
        </div>

        <h2 className="font-display text-4xl md:text-5xl font-bold text-white leading-tight mb-12">
          What clients{" "}
          <span className="gradient-text">actually say.</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="glass rounded-xl p-6 border border-white/5 hover:border-jade/15 transition-all duration-300 flex flex-col"
            >
              {/* Quote mark */}
              <div className="text-jade text-4xl font-display font-bold leading-none mb-4 opacity-60">
                &ldquo;
              </div>

              <p className="text-ghost-light text-sm leading-relaxed flex-1 mb-6">
                {t.text}
              </p>

              <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                <div className="w-9 h-9 rounded-full bg-jade/10 border border-jade/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-jade font-mono text-xs font-bold">{t.avatar}</span>
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">{t.name}</div>
                  <div className="text-ghost text-xs">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
