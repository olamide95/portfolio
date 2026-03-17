"use client";
import { engineer } from "@/lib/data";

const highlights = [
  {
    icon: "📱",
    title: "Mobile-First Builder",
    desc: "Cross-platform apps in Flutter, Android, and iOS — production-ready, performant, and beautiful on every device.",
  },
  {
    icon: "🌐",
    title: "Full-Stack Web",
    desc: "React, Next.js, Node.js, NestJS — from landing pages to complex SaaS dashboards and API architectures.",
  },
  {
    icon: "🏗️",
    title: "Systems Thinker",
    desc: "I design for resilience. PostgreSQL, microservices, real-time — built to handle scale without drama.",
  },
  {
    icon: "🎯",
    title: "Industry-Tested",
    desc: "Shipped in Fintech, ERP, Logistics, E-commerce, and EdTech — domains that demand correctness and reliability.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32 relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section label */}
        <div className="flex items-center gap-3 mb-14">
          <span className="font-mono text-jade text-xs tracking-[0.2em]">01 /</span>
          <span className="text-ghost text-sm tracking-widest uppercase font-medium">
            About
          </span>
          <div className="flex-1 h-px bg-white/5" />
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left — bio */}
          <div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
              I write code that{" "}
              <span className="gradient-text">outlives</span> the deadline.
            </h2>

            <div className="space-y-4 text-ghost-light leading-relaxed">
              {engineer.bio.split("\n\n").map((para, i) => (
                <p key={i} className={i === 0 ? "text-base md:text-lg" : "text-base text-ghost"}>
                  {para}
                </p>
              ))}
            </div>

            <div className="mt-8 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-jade/10 border border-jade/20 flex items-center justify-center">
                <span className="text-jade text-lg font-bold font-display">A</span>
              </div>
              <div>
                <div className="text-white font-display font-semibold text-sm">
                  {engineer.name}
                </div>
                <div className="text-ghost text-xs font-mono">{engineer.location}</div>
              </div>
            </div>
          </div>

          {/* Right — highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {highlights.map((h) => (
              <div
                key={h.title}
                className="glass glass-hover rounded-xl p-5 transition-all duration-300 group cursor-default"
              >
                <div className="text-2xl mb-3">{h.icon}</div>
                <h3 className="font-display font-semibold text-white text-sm mb-2 group-hover:text-jade transition-colors">
                  {h.title}
                </h3>
                <p className="text-ghost text-sm leading-relaxed">{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
