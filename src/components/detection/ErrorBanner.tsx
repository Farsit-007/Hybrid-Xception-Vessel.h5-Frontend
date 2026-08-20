"use client";

import { useState } from "react";
import { ApiClientError } from "@/lib/api";

interface ErrorBannerProps {
  error: unknown;
  onRetry?: () => void;
  onDismiss: () => void;
}

function getErrorParts(error: unknown): {
  tone: "rose" | "amber" | "cyan";
  title: string;
  message: string;
  detail?: string;
  isNetwork: boolean;
  retryable: boolean;
  status?: number;
  statusText?: string;
  endpoint?: string;
  method?: string;
  timestamp?: string;
  overloaded?: import("@/lib/api").OverloadedDetails;
} {
  if (error instanceof ApiClientError) {
    const f = error.failure;
    const tone =
      f.kind === "server-overloaded"
        ? "amber"
        : f.kind === "server-error"
        ? "rose"
        : f.kind === "network"
        ? "rose"
        : "rose";
    return {
      tone,
      title: f.title,
      message: f.message,
      detail: f.detail,
      isNetwork: f.kind === "network",
      retryable:
        f.kind === "server-overloaded" ||
        f.kind === "server-error" ||
        f.kind === "network" ||
        f.kind === "unknown",
      status: f.status,
      statusText: f.statusText,
      endpoint: f.endpoint,
      method: f.method,
      timestamp: f.timestamp,
      overloaded: f.overloaded,
    };
  }

  if (error instanceof Error) {
    return {
      tone: "rose",
      title: "Something went wrong",
      message: error.message || "An unexpected error occurred.",
      isNetwork: false,
      retryable: true,
    };
  }

  return {
    tone: "rose",
    title: "Something went wrong",
    message: "An unexpected error occurred. Please try again.",
    isNetwork: false,
    retryable: true,
  };
}

const TONE_CLASSES = {
  rose: {
    border: "border-rose-400/30",
    bg: "bg-rose-400/10",
    text: "text-rose-100",
    title: "text-rose-200",
    pill: "border-rose-400/30 bg-rose-400/10 text-rose-200",
    dot: "bg-rose-400",
    icon: "text-rose-300",
    btn: "border-rose-300/30 bg-rose-400/10 text-rose-100 hover:bg-rose-400/15 hover:text-white",
    detailsPanel: "border-rose-400/20 bg-rose-400/[0.04]",
    detailsLabel: "text-rose-200",
    detailsItem: "text-rose-100/85",
    detailsMuted: "text-rose-200/60",
  },
  amber: {
    border: "border-amber-400/30",
    bg: "bg-amber-400/10",
    text: "text-amber-100",
    title: "text-amber-200",
    pill: "border-amber-400/30 bg-amber-400/10 text-amber-200",
    dot: "bg-amber-400",
    icon: "text-amber-300",
    btn: "border-amber-300/30 bg-amber-400/10 text-amber-100 hover:bg-amber-400/15 hover:text-white",
    detailsPanel: "border-amber-400/20 bg-amber-400/[0.04]",
    detailsLabel: "text-amber-200",
    detailsItem: "text-amber-100/85",
    detailsMuted: "text-amber-200/60",
  },
  cyan: {
    border: "border-cyan-400/30",
    bg: "bg-cyan-400/10",
    text: "text-cyan-100",
    title: "text-cyan-200",
    pill: "border-cyan-400/30 bg-cyan-400/10 text-cyan-200",
    dot: "bg-cyan-400",
    icon: "text-cyan-300",
    btn: "border-cyan-300/30 bg-cyan-400/10 text-cyan-100 hover:bg-cyan-400/15 hover:text-white",
    detailsPanel: "border-cyan-400/20 bg-cyan-400/[0.04]",
    detailsLabel: "text-cyan-200",
    detailsItem: "text-cyan-100/85",
    detailsMuted: "text-cyan-200/60",
  },
} as const;

function formatTimestamp(iso?: string) {
  if (!iso) return "";
  try {
    const d = new Date(iso);
    return d.toLocaleTimeString();
  } catch {
    return iso;
  }
}

export default function ErrorBanner({
  error,
  onRetry,
  onDismiss,
}: ErrorBannerProps) {
  const parts = getErrorParts(error);
  const c = TONE_CLASSES[parts.tone];
  const hasDetails = !!parts.overloaded;
  const [detailsOpen, setDetailsOpen] = useState(hasDetails);

  return (
    <div
      role="alert"
      aria-live="assertive"
      className={`mt-4 overflow-hidden rounded-2xl border ${c.border} ${c.bg} backdrop-blur-md`}
    >
      {/* Header row */}
      <div className="flex items-start justify-between gap-4 px-5 py-4">
        <div className="flex items-start gap-3">
          <div className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${c.pill}`}>
            <svg
              viewBox="0 0 24 24"
              className={`h-4 w-4 ${c.icon}`}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              {parts.isNetwork ? (
                <>
                  <path d="M2 8.5A14 14 0 0 1 22 8.5" />
                  <path d="M5 12.5A10 10 0 0 1 19 12.5" />
                  <path d="M8.5 16.5A6 6 0 0 1 15.5 16.5" />
                  <circle cx="12" cy="20" r="1.2" fill="currentColor" stroke="none" />
                </>
              ) : parts.status === 504 ? (
                <>
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 7v5l3 2" />
                </>
              ) : (
                <>
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 8v4M12 16h.01" />
                </>
              )}
            </svg>
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`text-[10px] font-semibold uppercase tracking-[0.2em] ${c.title}`}>
                Error
              </span>
              <span className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] uppercase tracking-wider ${c.pill}`}>
                <span className={`h-1.5 w-1.5 rounded-full ${c.dot}`} />
                {parts.isNetwork
                  ? "Network"
                  : parts.status === 502 || parts.status === 503 || parts.status === 504
                  ? "Server unavailable"
                  : parts.retryable
                  ? "Retry available"
                  : "Action required"}
              </span>
              {parts.status && (
                <span className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[10px] ${c.pill}`}>
                  HTTP {parts.status}
                  {parts.statusText ? ` · ${parts.statusText}` : ""}
                </span>
              )}
            </div>
            <h4 className={`mt-1 font-display text-base font-semibold tracking-tight ${c.title}`}>
              {parts.title}
            </h4>
          </div>
        </div>
        <button
          type="button"
          aria-label="Dismiss error"
          onClick={onDismiss}
          className={`shrink-0 rounded-full border ${c.pill} p-1.5 transition-colors hover:bg-white/5`}
        >
          <svg
            viewBox="0 0 24 24"
            className="h-3.5 w-3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M6 6l12 12M6 18L18 6" />
          </svg>
        </button>
      </div>

      {/* Body */}
      <div className={`px-5 pb-4 text-sm leading-relaxed ${c.text}`}>
        <p>{parts.message}</p>
        {parts.detail && (
          <p className="mt-2 rounded-lg border border-white/5 bg-white/[0.03] px-3 py-2 text-xs text-white/65">
            <span className="text-white/45">Server detail ·&nbsp;</span>
            {parts.detail}
          </p>
        )}
      </div>

      {/* 502/503/504 rich details */}
      {parts.overloaded && (
        <div className={`mx-5 mb-4 rounded-xl border ${c.detailsPanel} p-4 text-xs leading-relaxed`}>
          <button
            type="button"
            onClick={() => setDetailsOpen((v) => !v)}
            className="flex w-full items-center justify-between gap-2 text-left"
            aria-expanded={detailsOpen}
          >
            <span className={`flex items-center gap-2 font-semibold uppercase tracking-wider ${c.detailsLabel}`}>
              <svg
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 16v-4M12 8h.01" />
              </svg>
              Details
            </span>
            <span className={`flex items-center gap-1 ${c.detailsMuted}`}>
              {detailsOpen ? "Hide" : "Show"}
              <svg
                viewBox="0 0 24 24"
                className={`h-3.5 w-3.5 transition-transform ${detailsOpen ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </span>
          </button>

          {detailsOpen && (
            <div className="mt-3 space-y-3">
              <p className={c.detailsItem}>
                <span className={`font-semibold ${c.detailsLabel}`}>What happened ·&nbsp;</span>
                {parts.overloaded.whatHappened}
              </p>
              <p className={c.detailsItem}>
                <span className={`font-semibold ${c.detailsLabel}`}>Why ·&nbsp;</span>
                {parts.overloaded.whyItHappens}
              </p>
              <p className={c.detailsItem}>
                <span className={`font-semibold ${c.detailsLabel}`}>Try later ·&nbsp;</span>
                {parts.overloaded.whatToDo}
              </p>

              <div className={`rounded-lg border border-white/5 bg-white/[0.02] p-3 font-mono text-[11px] leading-relaxed ${c.detailsMuted}`}>
                {parts.overloaded.technical.map((line, i) => (
                  <div key={i}>{line}</div>
                ))}
                {parts.endpoint && (
                  <div>
                    Request: {parts.method ?? "POST"} {parts.endpoint}
                  </div>
                )}
                {parts.timestamp && (
                  <div>Time: {formatTimestamp(parts.timestamp)}</div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Actions */}
      <div className={`flex flex-wrap items-center justify-end gap-2 border-t ${c.border} px-5 py-3`}>
        <button
          type="button"
          onClick={onDismiss}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/80 transition-colors hover:border-white/30 hover:text-white"
        >
          Dismiss
        </button>
        {parts.retryable && onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${c.btn}`}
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
            Try again
          </button>
        )}
      </div>
    </div>
  );
}