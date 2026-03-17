"use client";
import { useState } from "react";
import { projects } from "@/lib/data";
import ProjectCard from "@/components/ui/ProjectCard";

export default function ProjectsSection() {
  const [showAll, setShowAll] = useState(false);
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);
  const visible = showAll ? rest : rest.slice(0, 3);

  return (
    <section id="projects" className="py-24 md:py-32 relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section label */}
        <div className="flex items-center gap-3 mb-14">
          <span className="font-mono text-jade text-xs tracking-[0.2em]">03 /</span>
          <span className="text-ghost text-sm tracking-widest uppercase font-medium">
            Projects
          </span>
          <div className="flex-1 h-px bg-white/5" />
        </div>

        <div className="mb-12">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
            Products I&apos;ve{" "}
            <span className="gradient-text">shipped.</span>
          </h2>
          <p className="text-ghost text-lg max-w-2xl">
            Not side projects. Real platforms, real users, real stakes — across five
            industries and three continents.
          </p>
        </div>

        {/* Featured projects */}
        <div className="mb-6">
          <p className="text-xs font-mono text-jade tracking-widest uppercase mb-6">
            — Featured Work
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {featured.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>

        {/* More projects */}
        <div className="mt-12">
          <p className="text-xs font-mono text-ghost tracking-widest uppercase mb-6">
            — More Projects
          </p>
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {visible.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          {!showAll && rest.length > 3 && (
            <div className="mt-8 text-center">
              <button
                onClick={() => setShowAll(true)}
                className="inline-flex items-center gap-2 px-6 py-3 glass border border-white/10 text-ghost-light hover:text-jade hover:border-jade/30 font-mono text-sm rounded-lg transition-all duration-200"
              >
                Show {rest.length - 3} more projects ↓
              </button>
            </div>
          )}
        </div>

        {/* Landing pages note */}
        <div className="mt-12 p-6 glass rounded-xl border border-white/5">
          <p className="text-xs font-mono text-ghost uppercase tracking-widest mb-2">
            + Additional Work
          </p>
          <p className="text-ghost-light text-sm leading-relaxed">
            Beyond these platforms, I&apos;ve built{" "}
            <span className="text-white">10+ marketing landing pages</span> and
            corporate websites for businesses across sectors — high-performance,
            SEO-optimized, and conversion-focused. Available on request.
          </p>
        </div>
      </div>
    </section>
  );
}
