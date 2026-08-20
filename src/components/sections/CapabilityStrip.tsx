const items = [
  {
    label: "9",
    description: "Retinal conditions supported",
    accent: "from-cyan-400/30 to-blue-500/30",
  },
  {
    label: "AI",
    description: "Powered deep-learning analysis",
    accent: "from-blue-500/30 to-indigo-500/30",
  },
  {
    label: "Auto",
    description: "Vessel extraction built-in",
    accent: "from-sky-400/30 to-cyan-400/30",
  },
  {
    label: "224×224",
    description: "Image processing resolution",
    accent: "from-indigo-400/30 to-blue-500/30",
  },
];

export default function CapabilityStrip() {
  return (
    <section
      aria-label="Capabilities"
      className="relative mx-auto -mt-6 max-w-6xl px-6 sm:-mt-10 lg:px-10"
    >
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {items.map((item) => (
          <div
            key={item.label}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-md transition-colors hover:border-white/20 hover:bg-white/[0.05]"
          >
            <div
              className={`absolute -inset-px -z-10 rounded-2xl bg-gradient-to-br ${item.accent} opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-60`}
            />
            <div className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              {item.label}
            </div>
            <div className="mt-1 text-xs text-white/60 sm:text-sm">
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}