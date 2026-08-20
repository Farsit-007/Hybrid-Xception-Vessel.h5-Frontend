export default function Footer() {
  return (
    <footer className="relative mt-32 overflow-hidden">
      {/* Single soft glow centered behind the wordmark */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-72 w-[60rem] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl"
      />

      <div className="mx-auto max-w-4xl px-6 pb-16 pt-20 text-center lg:px-10">
        {/* Tiny eyebrow */}
        <div className="text-[10px] font-medium uppercase tracking-[0.5em] text-cyan-300/70">
          End of page
        </div>

        {/* Hero wordmark */}
        <div className="mt-6 font-display text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
          Retina<span className="bg-gradient-to-br from-cyan-300 to-blue-400 bg-clip-text text-transparent">AI</span>
        </div>

        {/* Thesis tagline */}
        <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-white/60 sm:text-base">
          A frontend companion to a hybrid deep-learning model — Xception with
          automatic retinal vessel extraction — built as part of a thesis
          research project on AI-assisted retinal disease screening.
        </p>

        {/* Decorative divider */}
        <div className="mx-auto mt-12 flex w-32 items-center justify-center gap-2">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-white/25" />
          <span className="h-1.5 w-1.5 rotate-45 rounded-sm bg-cyan-300/80 shadow-[0_0_12px_rgba(34,211,238,0.6)]" />
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-white/25" />
        </div>

        {/* Minimal meta row */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-white/45">
          <span>© {new Date().getFullYear()} RetinaAI</span>
          <span className="h-1 w-1 rounded-full bg-white/20" />
          <span>Thesis Research</span>
          <span className="h-1 w-1 rounded-full bg-white/20" />
          <span>For academic use</span>
        </div>

        {/* Disclaimer */}
        <p className="mx-auto mt-12 max-w-2xl text-[11px] leading-relaxed text-white/35">
          Research prototype — AI-generated analysis is for informational and
          academic purposes only and should not replace professional medical
          advice.
        </p>
      </div>

      {/* Bottom gradient line */}
      <div className="h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
    </footer>
  );
}