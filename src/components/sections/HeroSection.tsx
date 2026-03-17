"use client";
import { useEffect, useRef } from "react";
import { engineer, stats } from "@/lib/data";

export default function HeroSection() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${e.clientX - 150}px, ${e.clientY - 150}px)`;
      }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-20">
      {/* Ambient cursor glow */}
      <div
        ref={cursorRef}
        className="pointer-events-none fixed w-[300px] h-[300px] rounded-full opacity-20 transition-transform duration-700 ease-out"
        style={{
          background:
            "radial-gradient(circle, rgba(0,229,160,0.3) 0%, transparent 70%)",
          top: 0,
          left: 0,
        }}
      />

      {/* Grid background */}
      <div
        className="absolute inset-0 bg-grid-pattern bg-grid-sm opacity-100"
        style={{ backgroundSize: "40px 40px" }}
      />

      {/* Gradient orbs */}
      <div className="absolute top-20 right-[10%] w-[500px] h-[500px] rounded-full opacity-[0.06] blur-[100px] bg-jade animate-pulse-slow" />
      <div className="absolute bottom-10 left-[5%] w-[400px] h-[400px] rounded-full opacity-[0.04] blur-[80px] bg-purple-500 animate-pulse-slow" />

      <div className="relative max-w-6xl mx-auto px-6 py-20 w-full">
        {/* Status badge */}
        <div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-jade/20 mb-10"
          style={{ animationDelay: "0ms" }}
        >
          <span className="w-2 h-2 rounded-full bg-jade animate-pulse" />
          <span className="text-xs font-mono text-jade tracking-wider">
            AVAILABLE FOR REMOTE ROLES & CONTRACTS
          </span>
        </div>

        {/* Headline */}
        <div className="mb-6">
          <h1 className="font-display text-5xl md:text-7xl lg:text-[5.5rem] font-bold leading-[1.05] tracking-tight text-white mb-4">
            Engineering
            <br />
            <span className="gradient-text glow-text">Full-Stack</span>
            <br />
            Excellence.
          </h1>
        </div>

        {/* Subheadline */}
        <p className="text-ghost-light text-lg md:text-xl max-w-2xl mb-4 leading-relaxed font-light">
          Senior Software Engineer with{" "}
          <span className="text-white font-medium">7+ years</span> building
          production-grade products across{" "}
          <span className="text-jade">Mobile (Flutter · Android · iOS)</span> and{" "}
          <span className="text-white">Web (React · Next.js · Node.js)</span>.
        </p>
        <p className="text-ghost text-base md:text-lg max-w-xl mb-10 leading-relaxed">
          I build what ships, scales, and survives real users — from Fintech to ERP to
          two-sided marketplaces.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap gap-4 mb-20">
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 px-6 py-3 bg-jade text-ink font-display font-semibold rounded-lg hover:bg-jade-dim transition-all duration-200 shadow-[0_0_30px_rgba(0,229,160,0.3)] hover:shadow-[0_0_40px_rgba(0,229,160,0.4)]"
          >
            View Projects
            <svg
              className="w-4 h-4 group-hover:translate-x-1 transition-transform"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 glass border border-white/10 text-white font-display font-medium rounded-lg hover:border-jade/30 hover:text-jade transition-all duration-200"
          >
            Let&apos;s Talk
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 pt-10 border-t border-white/5">
          {stats.map((stat) => (
            <div key={stat.label} className="group">
              <div className="font-display text-3xl md:text-4xl font-bold text-white mb-1 group-hover:text-jade transition-colors duration-300">
                {stat.value}
              </div>
              <div className="text-ghost text-xs md:text-sm font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-40">
        <div className="w-px h-8 bg-ghost" />
        <span className="text-ghost text-xs font-mono tracking-widest">SCROLL</span>
      </div>
    </section>
  );
}
