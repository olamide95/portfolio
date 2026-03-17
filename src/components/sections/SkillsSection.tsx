"use client";
import { skills } from "@/lib/data";

export default function SkillsSection() {
  return (
    <section id="skills" className="py-24 md:py-32 relative">
      {/* bg accent */}
      <div className="absolute inset-0 bg-[#111118]/40" />

      <div className="relative max-w-6xl mx-auto px-6">
        {/* Section label */}
        <div className="flex items-center gap-3 mb-14">
          <span className="font-mono text-jade text-xs tracking-[0.2em]">02 /</span>
          <span className="text-ghost text-sm tracking-widest uppercase font-medium">
            Skills & Stack
          </span>
          <div className="flex-1 h-px bg-white/5" />
        </div>

        <div className="mb-10">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white leading-tight">
            The tools I trust{" "}
            <span className="gradient-text">in production.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {skills.map((category) => (
            <div
              key={category.category}
              className="glass rounded-xl p-6 hover:border-jade/20 transition-all duration-300 group"
              style={{ border: "1px solid rgba(255,255,255,0.06)" }}
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="text-2xl">{category.icon}</span>
                <h3 className="font-display font-semibold text-white text-sm">
                  {category.category}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.items.map((skill) => (
                  <span
                    key={skill}
                    className="tag hover:bg-jade/15 transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Also familiar with */}
        <div className="mt-10 p-5 glass rounded-xl border border-white/5">
          <p className="text-ghost text-xs font-mono uppercase tracking-widest mb-3">
            Also comfortable with
          </p>
          <div className="flex flex-wrap gap-2">
            {[
              "Python",
              "Prisma ORM",
              "Stripe",
              "Paystack",
              "Cloudinary",
              "SendGrid",
              "Twilio",
              "Nginx",
              "PM2",
              "Git / GitHub Actions",
              "Figma",
              "Agile / Scrum",
            ].map((t) => (
              <span
                key={t}
                className="text-xs font-mono text-ghost bg-white/3 border border-white/5 px-3 py-1 rounded"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
