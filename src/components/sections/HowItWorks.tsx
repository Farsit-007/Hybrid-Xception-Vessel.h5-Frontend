const steps = [
  {
    n: "01",
    title: "Upload",
    description:
      "Upload a retinal fundus image in JPG, PNG, or WEBP format. We support drag-and-drop or file picker.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="h-6 w-6"
      >
        <path d="M12 16V4M12 4l-4 4M12 4l4 4" />
        <path d="M4 14v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4" />
      </svg>
    ),
  },
  {
    n: "02",
    title: "AI Analysis",
    description:
      "The hybrid Xception model processes the retinal image and automatically extracts retinal vessels for analysis.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="h-6 w-6"
      >
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" />
      </svg>
    ),
  },
  {
    n: "03",
    title: "Result",
    description:
      "Receive the predicted retinal condition along with a confidence score, presented in a clear, easy-to-read format.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="h-6 w-6"
      >
        <path d="M20 6 9 17l-5-5" />
      </svg>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative mx-auto mt-24 max-w-7xl px-6 lg:px-10"
    >
      <div className="mx-auto max-w-2xl text-center">
        <div className="text-xs font-medium uppercase tracking-[0.3em] text-cyan-300/80">
          Process
        </div>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          How It Works
        </h2>
        <p className="mt-3 text-white/60">
          From upload to insight in three elegant steps.
        </p>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {steps.map((step) => (
          <div
            key={step.n}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md transition-colors hover:border-cyan-400/30 hover:bg-white/[0.05]"
          >
            <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-cyan-400/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
            <div className="flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-200">
                {step.icon}
              </div>
              <span className="font-display text-2xl font-semibold tracking-tight text-white/20">
                {step.n}
              </span>
            </div>
            <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-white">
              {step.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/65">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}