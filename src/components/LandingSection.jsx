export default function LandingSection({ onStart }) {
  return (
    <section className="bg-grid" aria-labelledby="landing-heading">
      <div className="max-w-4xl mx-auto px-4 py-12 sm:py-16 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-500/10 border border-accent-500/20 mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-success-500 animate-pulse" />
          <span className="text-xs font-medium text-accent-400">Free &amp; Open Source</span>
        </div>

        {/* Heading */}
        <h1
          id="landing-heading"
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight mb-4"
        >
          <span className="text-dark-100">Free HTML, CSS &amp; JS</span>
          <br />
          <span className="gradient-text">Live Editor Online</span>
        </h1>

        {/* Description */}
        <p className="text-dark-400 text-sm sm:text-base max-w-xl mx-auto mb-8 leading-relaxed">
          Write HTML, CSS &amp; JavaScript code, see instant live previews, choose from pre-built templates,
          and share your creations — all in your browser, no signup required.
        </p>

        {/* Feature badges */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
          {[
            { icon: '⚡', text: 'Live Preview' },
            { icon: '🎨', text: 'Syntax Highlighting' },
            { icon: '📱', text: 'Responsive Testing' },
            { icon: '🔗', text: 'Shareable URLs' },
            { icon: '💾', text: 'Auto-Save' },
          ].map(({ icon, text }) => (
            <span
              key={text}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-dark-800/60 border border-dark-700/50 text-xs font-medium text-dark-300"
            >
              <span>{icon}</span> {text}
            </span>
          ))}
        </div>

        {/* CTA */}
        <div className="flex items-center justify-center gap-3">
          <button
            onClick={onStart}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-accent-500 to-purple-500 text-white text-sm font-semibold shadow-lg shadow-accent-500/20 hover:shadow-accent-500/40 hover:scale-[1.02] transition-smooth border-none cursor-pointer"
          >
            Start Coding
            <span className="text-base">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}
