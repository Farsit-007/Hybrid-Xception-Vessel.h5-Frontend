import { RETINAL_CLASSES } from "@/types/api";
import { CLASS_ACCENT, TONE_CLASSES } from "@/lib/utils";

export default function SupportedConditions() {
  return (
    <section
      id="conditions"
      className="relative mx-auto mt-24 max-w-7xl px-6 lg:px-10"
    >
      <div className="mx-auto max-w-2xl text-center">
        <div className="text-xs font-medium uppercase tracking-[0.3em] text-cyan-300/80">
          Coverage
        </div>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Supported Conditions
        </h2>
        <p className="mt-3 text-white/60">
          The model is trained to recognize {RETINAL_CLASSES.length} retinal
          conditions across the most common diagnostic categories.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {RETINAL_CLASSES.map((cls, idx) => {
          const tone = CLASS_ACCENT[cls].tone;
          const c = TONE_CLASSES[tone];
          return (
            <div
              key={cls}
              className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-cyan-400/30 hover:bg-white/[0.05]"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-navy-900/60 font-display text-xs text-white/60">
                  {String(idx).padStart(2, "0")}
                </span>
                <div>
                  <div className="font-medium text-white">{cls}</div>
                  <div className="text-xs text-white/50">
                    Class index {idx}
                  </div>
                </div>
              </div>
              <div
                className={`flex items-center gap-2 text-xs uppercase tracking-wider ${c.text}`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${c.dot}`} />
                {cls === "Healthy" ? "Healthy" : "Conditional"}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}