"use client";
import { useState } from "react";

interface Project {
  id: string;
  name: string;
  tagline: string;
  category: string;
  description: string;
  problem: string;
  features: string[];
  stack: string[];
  platforms: string[];
  color: string;
  link?: string;
  stores?: { playStore?: string; appStore?: string };
  featured: boolean;
}

export default function ProjectCard({ project }: { project: Project }) {
  const [expanded, setExpanded] = useState(false);

  const platformEmoji: Record<string, string> = {
    Android: "🤖",
    iOS: "🍎",
    Web: "🌐",
  };

  return (
    <div
      className="glass rounded-2xl overflow-hidden border transition-all duration-300 hover:shadow-[0_0_40px_rgba(0,229,160,0.06)] group"
      style={{ borderColor: "rgba(255,255,255,0.06)" }}
    >
      {/* Color accent bar */}
      <div
        className="h-1 w-full"
        style={{ background: `linear-gradient(90deg, ${project.color}, transparent)` }}
      />

      <div className="p-6 md:p-8">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-mono text-ghost">{project.category}</span>
            </div>
            <h3 className="font-display text-xl md:text-2xl font-bold text-white group-hover:text-jade transition-colors duration-300">
              {project.name}
            </h3>
          </div>
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: `${project.color}18`, border: `1px solid ${project.color}30` }}
          >
            <span
              className="font-display font-bold text-sm"
              style={{ color: project.color }}
            >
              {project.name[0]}
            </span>
          </div>
        </div>

        {/* Tagline */}
        <p className="text-jade text-sm font-medium italic mb-3">&ldquo;{project.tagline}&rdquo;</p>

        {/* Description */}
        <p className="text-ghost text-sm leading-relaxed mb-5">
          {project.description}
        </p>

        {/* Platforms */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.platforms.map((p) => (
            <span
              key={p}
              className="text-xs font-mono bg-white/4 border border-white/8 text-ghost-light px-3 py-1 rounded-full"
            >
              {platformEmoji[p]} {p}
            </span>
          ))}
        </div>

        {/* Expand/Collapse */}
        {expanded && (
          <div className="border-t border-white/5 pt-5 mt-2 space-y-5">
            {/* Problem */}
            <div>
              <p className="text-xs font-mono text-ghost uppercase tracking-widest mb-2">
                Problem Solved
              </p>
              <p className="text-ghost-light text-sm leading-relaxed">{project.problem}</p>
            </div>

            {/* Features */}
            <div>
              <p className="text-xs font-mono text-ghost uppercase tracking-widest mb-3">
                Key Features
              </p>
              <ul className="space-y-1.5">
                {project.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-ghost-light">
                    <span className="text-jade mt-0.5 text-xs">▸</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech stack */}
            <div>
              <p className="text-xs font-mono text-ghost uppercase tracking-widest mb-3">
                Tech Stack
              </p>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((t) => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Footer actions */}
        <div className="flex items-center justify-between mt-5 pt-4 border-t border-white/5">
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-xs font-mono text-ghost hover:text-jade transition-colors flex items-center gap-1.5"
          >
            {expanded ? "Show less ↑" : "Case study ↓"}
          </button>

          <div className="flex items-center gap-3">
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium px-3 py-1.5 rounded-lg border border-jade/25 text-jade hover:bg-jade/10 transition-all duration-200 flex items-center gap-1.5"
              >
                Live Site
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            )}
            {project.stores?.playStore && (
              <a
                href={project.stores.playStore}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-ghost hover:text-jade transition-colors font-mono"
              >
                Play Store
              </a>
            )}
            {project.stores?.appStore && (
              <a
                href={project.stores.appStore}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-ghost hover:text-jade transition-colors font-mono"
              >
                App Store
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
