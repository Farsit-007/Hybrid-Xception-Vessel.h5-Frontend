export default function ArchitectureFlow() {
  return (
    <section
      id="architecture"
      className="relative mx-auto mt-24 max-w-6xl px-6 lg:px-10"
    >
      <div className="mx-auto max-w-2xl text-center">
        <div className="text-xs font-medium uppercase tracking-[0.3em] text-cyan-300/80">
          Architecture
        </div>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          End-to-End Flow
        </h2>
        <p className="mt-3 text-white/60">
          From the trained deep-learning weights to a real-time prediction in
          your browser.
        </p>
      </div>

      {/* Desktop / large layout */}
      <div className="relative mt-12 hidden md:block">
        <FlowDesktop />
      </div>

      {/* Mobile layout */}
      <div className="relative mt-10 md:hidden">
        <FlowMobile />
      </div>

      {/* Footnote */}
      <p className="mx-auto mt-10 max-w-2xl text-center text-xs text-white/45">
        The hybrid Xception model lives as a serialized{" "}
        <span className="font-mono text-white/70">.h5</span> artifact. FastAPI
        loads it on startup, performs inference on each upload, and exposes the
        result over HTTP — which the Next.js frontend consumes.
      </p>
    </section>
  );
}

function NodeCard({
  variant,
  icon,
  title,
  subtitle,
  badge,
}: {
  variant: "model" | "api" | "ui";
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  badge: string;
}) {
  const styles =
    variant === "model"
      ? {
          ring: "from-amber-400/30 via-amber-300/10 to-transparent",
          border: "border-amber-300/30",
          bg: "bg-amber-400/[0.06]",
          iconWrap: "border-amber-300/40 bg-amber-400/10 text-amber-200",
          badge: "border-amber-300/30 bg-amber-400/10 text-amber-200",
        }
      : variant === "api"
      ? {
          ring: "from-emerald-400/30 via-emerald-300/10 to-transparent",
          border: "border-emerald-300/30",
          bg: "bg-emerald-400/[0.06]",
          iconWrap: "border-emerald-300/40 bg-emerald-400/10 text-emerald-200",
          badge: "border-emerald-300/30 bg-emerald-400/10 text-emerald-200",
        }
      : {
          ring: "from-cyan-400/30 via-sky-300/10 to-transparent",
          border: "border-cyan-300/30",
          bg: "bg-cyan-400/[0.06]",
          iconWrap: "border-cyan-300/40 bg-cyan-400/10 text-cyan-200",
          badge: "border-cyan-300/30 bg-cyan-400/10 text-cyan-200",
        };

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border ${styles.border} ${styles.bg} p-5 backdrop-blur-md transition-transform hover:-translate-y-0.5`}
    >
      <div
        aria-hidden
        className={`pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br ${styles.ring} opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100`}
      />
      <div className="relative">
        <div className="flex items-center justify-between">
          <div
            className={`flex h-11 w-11 items-center justify-center rounded-xl border ${styles.iconWrap}`}
          >
            {icon}
          </div>
          <span
            className={`rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${styles.badge}`}
          >
            {badge}
          </span>
        </div>
        <h3 className="mt-4 font-display text-lg font-semibold tracking-tight text-white">
          {title}
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-white/60">{subtitle}</p>
      </div>
    </div>
  );
}

function Arrow({ label, hint }: { label: string; hint?: string }) {
  return (
    <div className="relative flex flex-col items-center justify-center px-2">
      <div className="text-[10px] font-medium uppercase tracking-widest text-white/45">
        {label}
      </div>
      <div className="relative mt-2 flex h-10 w-full items-center">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/20 to-white/30" />
        <div className="absolute right-1 top-1/2 -translate-y-1/2">
          <svg
            viewBox="0 0 24 24"
            className="h-3.5 w-3.5 text-white/40"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M5 12h14M13 5l7 7-7 7" />
          </svg>
        </div>
        {/* Animated pulse */}
        <span className="absolute inset-0 flex items-center">
          <span className="h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-cyan-300 shadow-[0_0_14px_4px_rgba(34,211,238,0.55)] animate-[flowPulse_2.4s_ease-in-out_infinite]" />
        </span>
      </div>
      {hint && (
        <div className="mt-1 font-mono text-[10px] text-white/40">{hint}</div>
      )}
    </div>
  );
}

function FlowDesktop() {
  return (
    <div className="relative">
      {/* Connecting line under the cards */}
      <div
        aria-hidden
        className="absolute left-[16.66%] right-[16.66%] top-[7.25rem] h-px bg-gradient-to-r from-amber-300/30 via-emerald-300/40 to-cyan-300/30"
      />

      <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-start gap-3">
        <NodeCard
          variant="model"
          badge=".h5"
          title="Hybrid Xception Model"
          subtitle="Trained Keras/TensorFlow weights for 9 retinal conditions. Serialized as a single .h5 file."
          icon={
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <path d="M12 2 3 7l9 5 9-5-9-5Z" />
              <path d="M3 12l9 5 9-5" />
              <path d="M3 17l9 5 9-5" />
            </svg>
          }
        />
        <Arrow label="loaded at startup" hint="tf.keras.models.load_model" />
        <NodeCard
          variant="api"
          badge="FastAPI"
          title="Inference Backend"
          subtitle="Python FastAPI service. Receives the upload, extracts vessels, runs prediction, returns JSON."
          icon={
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <rect x="3" y="4" width="18" height="6" rx="1.5" />
              <rect x="3" y="14" width="18" height="6" rx="1.5" />
              <circle cx="7" cy="7" r="0.6" fill="currentColor" />
              <circle cx="7" cy="17" r="0.6" fill="currentColor" />
              <path d="M11 7h6M11 17h6" />
            </svg>
          }
        />
        <Arrow label="over HTTPS" hint="POST /predict · multipart" />
        <NodeCard
          variant="ui"
          badge="Next.js"
          title="Frontend Application"
          subtitle="Next.js + React UI. Uploads the image, renders predictions, health status, and results."
          icon={
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <rect x="3" y="4" width="18" height="14" rx="2" />
              <path d="M8 21h8M12 18v3" />
            </svg>
          }
        />
      </div>

      {/* Detail strip below */}
      <div className="mt-10 grid grid-cols-3 gap-3 text-center">
        <DetailItem
          label="Format"
          value="Keras HDF5"
          sub="architecture + weights"
        />
        <DetailItem
          label="Transport"
          value="HTTP / JSON"
          sub="multipart/form-data"
        />
        <DetailItem
          label="Client"
          value="TypeScript fetch"
          sub="with Next.js rewrite proxy"
        />
      </div>

      {/* Local keyframes for the pulse animation */}
      <style>{`
        @keyframes flowPulse {
          0%   { transform: translateX(0%);   opacity: 0; }
          15%  { opacity: 1; }
          85%  { opacity: 1; }
          100% { transform: translateX(900%); opacity: 0; }
        }
      `}</style>
    </div>
  );
}

function DetailItem({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <div className="rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3">
      <div className="text-[10px] font-semibold uppercase tracking-widest text-white/45">
        {label}
      </div>
      <div className="mt-1 font-display text-sm font-semibold text-white">
        {value}
      </div>
      <div className="mt-0.5 text-[11px] text-white/45">{sub}</div>
    </div>
  );
}

function FlowMobile() {
  return (
    <div className="flex flex-col items-stretch">
      <NodeCard
        variant="model"
        badge=".h5"
        title="Hybrid Xception Model"
        subtitle="Trained Keras/TensorFlow weights. Serialized as .h5."
        icon={
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <path d="M12 2 3 7l9 5 9-5-9-5Z" />
            <path d="M3 12l9 5 9-5" />
            <path d="M3 17l9 5 9-5" />
          </svg>
        }
      />
      <VerticalArrow label="loaded at startup" />
      <NodeCard
        variant="api"
        badge="FastAPI"
        title="Inference Backend"
        subtitle="Receives upload, extracts vessels, runs prediction, returns JSON."
        icon={
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <rect x="3" y="4" width="18" height="6" rx="1.5" />
            <rect x="3" y="14" width="18" height="6" rx="1.5" />
            <circle cx="7" cy="7" r="0.6" fill="currentColor" />
            <circle cx="7" cy="17" r="0.6" fill="currentColor" />
            <path d="M11 7h6M11 17h6" />
          </svg>
        }
      />
      <VerticalArrow label="POST /predict" />
      <NodeCard
        variant="ui"
        badge="Next.js"
        title="Frontend Application"
        subtitle="Uploads the image and renders the result."
        icon={
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <rect x="3" y="4" width="18" height="14" rx="2" />
            <path d="M8 21h8M12 18v3" />
          </svg>
        }
      />

      <style>{`
        @keyframes flowPulseV {
          0%   { transform: translateY(0%);   opacity: 0; }
          15%  { opacity: 1; }
          85%  { opacity: 1; }
          100% { transform: translateY(900%); opacity: 0; }
        }
      `}</style>
    </div>
  );
}

function VerticalArrow({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center py-2">
      <div className="text-[10px] font-medium uppercase tracking-widest text-white/45">
        {label}
      </div>
      <div className="relative my-1 h-10 w-px bg-gradient-to-b from-transparent via-white/25 to-white/30">
        <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-cyan-300 shadow-[0_0_14px_4px_rgba(34,211,238,0.55)] animate-[flowPulseV_2.4s_ease-in-out_infinite]" />
        <svg
          viewBox="0 0 24 24"
          className="absolute -bottom-2 left-1/2 h-3.5 w-3.5 -translate-x-1/2 text-white/40"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </div>
    </div>
  );
}