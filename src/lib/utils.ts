import type { RetinalClassName } from "@/types/api";

export const ACCEPTED_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
] as const;

export const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

export function isAcceptedType(type: string): boolean {
  return (ACCEPTED_MIME_TYPES as readonly string[]).includes(type);
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  const i = Math.min(units.length - 1, Math.floor(Math.log(bytes) / Math.log(1024)));
  const value = bytes / Math.pow(1024, i);
  return `${value.toFixed(value >= 10 || i === 0 ? 0 : 1)} ${units[i]}`;
}

export type Tone = "emerald" | "cyan" | "amber" | "rose";

export interface ClassAccent {
  tone: Tone;
  label: string;
}

export const CLASS_ACCENT: Record<RetinalClassName, ClassAccent> = {
  Healthy: { tone: "emerald", label: "No concerning findings" },
  CSCR: { tone: "amber", label: "Requires follow-up" },
  Cataract: { tone: "amber", label: "Requires follow-up" },
  "Diabetic Retinopathy": { tone: "rose", label: "Requires attention" },
  "Disc Edema": { tone: "rose", label: "Requires attention" },
  Glaucoma: { tone: "rose", label: "Requires attention" },
  "Macular Scar": { tone: "amber", label: "Requires follow-up" },
  "Retinal Detachment": { tone: "rose", label: "Requires urgent attention" },
  "Retinitis Pigmentosa": { tone: "rose", label: "Requires attention" },
};

export interface ToneClasses {
  ring: string;
  text: string;
  pill: string;
  panel: string;
  dot: string;
  bar: string;
}

export const TONE_CLASSES: Record<Tone, ToneClasses> = {
  emerald: {
    ring: "stroke-emerald-400",
    text: "text-emerald-200",
    pill: "border-emerald-400/30 bg-emerald-400/10 text-emerald-200",
    panel: "from-emerald-400/10 via-emerald-400/5 to-transparent",
    dot: "bg-emerald-400",
    bar: "bg-gradient-to-r from-emerald-400 to-emerald-300",
  },
  cyan: {
    ring: "stroke-cyan-400",
    text: "text-cyan-200",
    pill: "border-cyan-400/30 bg-cyan-400/10 text-cyan-200",
    panel: "from-cyan-400/10 via-cyan-400/5 to-transparent",
    dot: "bg-cyan-400",
    bar: "bg-gradient-to-r from-cyan-400 to-blue-400",
  },
  amber: {
    ring: "stroke-amber-400",
    text: "text-amber-200",
    pill: "border-amber-400/30 bg-amber-400/10 text-amber-200",
    panel: "from-amber-400/10 via-amber-400/5 to-transparent",
    dot: "bg-amber-400",
    bar: "bg-gradient-to-r from-amber-300 to-amber-200",
  },
  rose: {
    ring: "stroke-rose-400",
    text: "text-rose-200",
    pill: "border-rose-400/30 bg-rose-400/10 text-rose-200",
    panel: "from-rose-400/10 via-rose-400/5 to-transparent",
    dot: "bg-rose-400",
    bar: "bg-gradient-to-r from-rose-400 to-amber-300",
  },
};

export function isHealthy(cls: RetinalClassName): boolean {
  return cls === "Healthy";
}