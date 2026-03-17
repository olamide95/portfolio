import { engineer } from "@/lib/data";

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-glow-jade opacity-30 pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-jade/30 to-transparent" />

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        {/* Label */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-jade/20 mb-8">
          <span className="w-2 h-2 rounded-full bg-jade animate-pulse" />
          <span className="text-xs font-mono text-jade tracking-wider">
            OPEN TO OPPORTUNITIES
          </span>
        </div>

        <h2 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
          Let&apos;s build
          <br />
          <span className="gradient-text glow-text">something great.</span>
        </h2>

        <p className="text-ghost-light text-lg md:text-xl max-w-2xl mx-auto mb-4 leading-relaxed">
          I&apos;m currently available for senior remote roles, high-value contracts,
          and ambitious startup partnerships.
        </p>

        <p className="text-ghost text-base max-w-xl mx-auto mb-12">
          Whether you&apos;re scaling a product, starting from scratch, or need someone to
          take technical ownership — let&apos;s talk.
        </p>

        {/* Primary CTA */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          <a
            href={`mailto:${engineer.email}`}
            className="group inline-flex items-center gap-3 px-8 py-4 bg-jade text-ink font-display font-bold rounded-xl hover:bg-jade-dim transition-all duration-200 shadow-[0_0_40px_rgba(0,229,160,0.3)] hover:shadow-[0_0_60px_rgba(0,229,160,0.4)] text-lg"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Send an Email
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>

          <a
            href={engineer.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 glass border border-white/10 text-white font-display font-medium rounded-xl hover:border-jade/30 hover:text-jade transition-all duration-200 text-lg"
          >
            LinkedIn Profile
          </a>
        </div>

        {/* Contact details */}
        <div className="flex flex-wrap justify-center gap-8 pt-8 border-t border-white/5">
          <div className="text-center">
            <p className="text-ghost text-xs font-mono uppercase tracking-widest mb-1">Email</p>
            <a href={`mailto:${engineer.email}`} className="text-white text-sm hover:text-jade transition-colors">
              {engineer.email}
            </a>
          </div>
          <div className="text-center">
            <p className="text-ghost text-xs font-mono uppercase tracking-widest mb-1">Phone</p>
            <a href={`tel:${engineer.phone}`} className="text-white text-sm hover:text-jade transition-colors">
              {engineer.phone}
            </a>
          </div>
          <div className="text-center">
            <p className="text-ghost text-xs font-mono uppercase tracking-widest mb-1">Location</p>
            <span className="text-white text-sm">{engineer.location}</span>
          </div>
          <div className="text-center">
            <p className="text-ghost text-xs font-mono uppercase tracking-widest mb-1">GitHub</p>
            <a href={engineer.github} target="_blank" rel="noopener noreferrer" className="text-white text-sm hover:text-jade transition-colors">
              github.com/olamide95
            </a>
          </div>
          <div className="text-center">
            <p className="text-ghost text-xs font-mono uppercase tracking-widest mb-1">Availability</p>
            <span className="text-jade text-sm font-medium">{engineer.availability}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
