"use client";

import { useHealth } from "@/lib/health";

export default function HealthStatus() {
  const state = useHealth();

  if (state.status === "loading") {
    return (
      <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-white/60 backdrop-blur-md">
        <span className="h-2 w-2 animate-soft-pulse rounded-full bg-white/40" />
        Checking AI service…
      </div>
    );
  }

  if (state.status === "down") {
    return (
      <div
        title={state.message}
        className="inline-flex items-center gap-2 rounded-full border border-rose-400/30 bg-rose-400/10 px-3 py-1.5 text-xs text-rose-200 backdrop-blur-md"
      >
        <span className="h-2 w-2 rounded-full bg-rose-400" />
        AI System Unavailable
      </div>
    );
  }

  const ready = state.data.model_loaded;
  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs backdrop-blur-md ${
        ready
          ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-200"
          : "border-amber-400/30 bg-amber-400/10 text-amber-200"
      }`}
    >
      <span
        className={`h-2 w-2 rounded-full ${
          ready ? "bg-emerald-400" : "bg-amber-400"
        }`}
      />
      {ready
        ? "AI System Operational"
        : "Model not loaded — analysis disabled"}
    </div>
  );
}