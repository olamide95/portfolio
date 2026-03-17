import { engineer } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="font-display text-white font-bold text-lg">
          <span className="text-jade">P</span>hilip<span className="text-jade">.</span>
        </div>
        <p className="text-ghost text-sm font-mono">
          © {new Date().getFullYear()} · Built with Next.js & Tailwind CSS
        </p>
        <div className="flex items-center gap-6">
          <a
            href={`mailto:${engineer.email}`}
            className="text-ghost hover:text-jade text-sm transition-colors"
          >
            Email
          </a>
          <a
            href={engineer.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-ghost hover:text-jade text-sm transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={engineer.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-ghost hover:text-jade text-sm transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
