"use client";

import { useEffect, useState } from "react";
import type { PredictSuccess } from "@/types/api";
import {
  CLASS_ACCENT,
  isHealthy,
  TONE_CLASSES,
  type Tone,
} from "@/lib/utils";

interface PredictionResultProps {
  result: PredictSuccess;
  onReset: () => void;
}

export default function PredictionResult({
  result,
  onReset,
}: PredictionResultProps) {
  const { prediction, message } = result;
  const accent = CLASS_ACCENT[prediction.class_name];
  const healthy = isHealthy(prediction.class_name);
  const tone: Tone = accent.tone;
  const c = TONE_CLASSES[tone];

  const [shown, setShown] = useState(0);
  useEffect(() => {
    let raf = 0;
    const target = prediction.confidence_percentage;
    const start = performance.now();
    const duration = 1100;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setShown(Number((target * eased).toFixed(2)));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [prediction.confidence_percentage]);

  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - Math.min(1, shown / 100));

  return (
    <div
      role="status"
      aria-live="polite"
      className="relative mt-6 animate-fade-up overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md sm:p-8"
    >
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br ${c.panel}`}
      />

      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-medium uppercase tracking-widest ${c.pill}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${c.dot}`} />
            {accent.label}
          </div>
          <h3 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {prediction.class_name}
          </h3>
          <p className="mt-2 max-w-md text-sm text-white/65">
            {message ||
              "The model has analyzed the retinal image and identified the most likely condition."}
          </p>
          <p className="mt-4 max-w-md text-xs text-white/45">
            AI-generated analysis is for informational purposes only and should
            not replace professional medical advice.
          </p>
        </div>

        <div className="relative mx-auto flex h-44 w-44 shrink-0 items-center justify-center sm:mx-0">
          <svg
            viewBox="0 0 140 140"
            className="absolute inset-0 h-full w-full -rotate-90"
          >
            <circle
              cx="70"
              cy="70"
              r={radius}
              fill="none"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="8"
            />
            <circle
              cx="70"
              cy="70"
              r={radius}
              fill="none"
              className={`${c.ring} transition-[stroke-dashoffset] duration-200`}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              style={{ filter: "drop-shadow(0 0 12px rgba(34,211,238,0.25))" }}
            />
          </svg>
          <div className="relative flex flex-col items-center">
            <span className={`font-display text-3xl font-semibold ${c.text}`}>
              {shown.toFixed(2)}
              <span className="text-base font-medium opacity-80">%</span>
            </span>
            <span className="text-[10px] uppercase tracking-widest text-white/50">
              Confidence
            </span>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <div className="h-2 w-full overflow-hidden rounded-full bg-white/[0.06]">
          <div
            className={`h-full rounded-full transition-[width] duration-300 ${c.bar}`}
            style={{ width: `${shown}%` }}
          />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/5 pt-5 text-xs text-white/50">
        <span>
          Class index:{" "}
          <span className="text-white/80">{prediction.class_index}</span>
        </span>
        <span>
          Raw probability:{" "}
          <span className="text-white/80">
            {prediction.confidence.toFixed(6)}
          </span>
        </span>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-white/80 transition-colors hover:border-white/30 hover:text-white"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-3.5 w-3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M3 12a9 9 0 1 0 3-6.7" />
            <path d="M3 4v5h5" />
          </svg>
          Analyze another image
        </button>
      </div>

      {!healthy && (
        <div className="mt-4 rounded-xl border border-white/5 bg-white/[0.02] p-4 text-xs text-white/60">
          <strong className="text-white/80">Note:</strong> This result suggests
          a possible finding that warrants review by an ophthalmologist or
          qualified healthcare provider.
        </div>
      )}
    </div>
  );
}