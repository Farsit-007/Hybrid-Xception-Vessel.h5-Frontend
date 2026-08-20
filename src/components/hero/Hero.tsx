"use client";

import { useEffect, useState } from "react";
import ArrowRightIcon from "@/components/brand/ArrowRightIcon";
import { scrollToId } from "@/lib/scroll";

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24"
    >
      {/* Ambient background */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 -translate-x-1/2 blur-3xl">
          <div className="h-[480px] w-[860px] rounded-full bg-gradient-to-tr from-blue-700/30 via-cyan-500/15 to-transparent" />
        </div>
        <div className="absolute -left-32 top-40 h-72 w-72 rounded-full bg-cyan-500/15 blur-3xl" />
        <div className="absolute right-0 top-20 h-80 w-80 rounded-full bg-blue-700/20 blur-3xl" />

        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(125,211,252,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(125,211,252,0.6) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
            maskImage:
              "radial-gradient(ellipse at center, black 30%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          }}
        />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16 lg:px-10">
        {/* Left */}
        <div
          className={`transition-all duration-700 ${
            mounted ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-medium uppercase tracking-widest text-cyan-200">
            <span className="h-1.5 w-1.5 animate-soft-pulse rounded-full bg-cyan-300" />
            AI-Powered Retinal Analysis
          </div>

          <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
            See Beyond the Image.{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-blue-400 bg-clip-text text-transparent">
              Understand the Eye.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
            RetinaAI uses a hybrid deep-learning architecture with automatic
            retinal vessel extraction to analyze fundus images and surface
            potential retinal conditions — instantly and non-invasively.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#detection"
              onClick={(e) => scrollToId(e, "detection")}
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-3 text-sm font-semibold text-navy-950 shadow-lg shadow-cyan-500/20 transition-transform hover:-translate-y-0.5 hover:shadow-cyan-400/30"
            >
              Analyze Retinal Image
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#how-it-works"
              onClick={(e) => scrollToId(e, "how-it-works")}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-3 text-sm font-medium text-white/80 backdrop-blur-md transition-colors hover:border-white/30 hover:text-white"
            >
              How It Works
            </a>
          </div>
        </div>

        {/* Right: visual */}
        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <RetinalVisual />
        </div>
      </div>
    </section>
  );
}



function RetinalVisual() {
  return (
    <div className="relative aspect-square w-full" aria-hidden>
      {/* Outer ring */}
      <div className="absolute inset-0 rounded-full border border-white/5" />
      <div className="absolute inset-6 rounded-full border border-white/5" />
      <div className="absolute inset-12 rounded-full border border-cyan-400/10" />

      {/* Orbit dots */}
      <div className="absolute inset-0 animate-orbit">
        <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-cyan-300 shadow-[0_0_18px_4px_rgba(34,211,238,0.5)]" />
      </div>
      <div
        className="absolute inset-0 animate-orbit"
        style={{ animationDuration: "26s", animationDirection: "reverse" }}
      >
        <span className="absolute right-2 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-sky-300" />
      </div>

      {/* Central retinal disc */}
      <div className="absolute left-1/2 top-1/2 h-[68%] w-[68%] -translate-x-1/2 -translate-y-1/2 rounded-full">
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-rose-500/15 via-amber-400/15 to-rose-700/20 blur-xl" />
        <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full">
          <defs>
            <radialGradient id="fundus" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fde68a" stopOpacity="0.4" />
              <stop offset="35%" stopColor="#f59e0b" stopOpacity="0.25" />
              <stop offset="70%" stopColor="#9f1239" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#1e1b4b" stopOpacity="0.5" />
            </radialGradient>
            <radialGradient id="optic" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fff7ed" stopOpacity="0.95" />
              <stop offset="60%" stopColor="#fbbf24" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#9a3412" stopOpacity="0.0" />
            </radialGradient>
            <radialGradient id="macula" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fde68a" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#7c2d12" stopOpacity="0.0" />
            </radialGradient>
          </defs>

          <circle cx="200" cy="200" r="180" fill="url(#fundus)" />

          {/* Vessels */}
          <g
            fill="none"
            stroke="rgba(254,205,211,0.55)"
            strokeWidth="1.4"
            strokeLinecap="round"
          >
            {Array.from({ length: 14 }).map((_, i) => {
              const angle = (i / 14) * Math.PI * 2;
              const cx = 200;
              const cy = 200;
              const r1 = 18;
              const r2 = 175;
              const x1 = cx + Math.cos(angle) * r1;
              const y1 = cy + Math.sin(angle) * r1;
              const x2 = cx + Math.cos(angle) * r2;
              const y2 = cy + Math.sin(angle) * r2;
              const cpx = cx + Math.cos(angle + 0.3) * 90;
              const cpy = cy + Math.sin(angle + 0.3) * 90;
              return (
                <path key={i} d={`M${x1} ${y1} Q${cpx} ${cpy} ${x2} ${y2}`} />
              );
            })}
            {Array.from({ length: 14 }).map((_, i) => {
              const angle = (i / 14) * Math.PI * 2 + 0.2;
              const cx = 200;
              const cy = 200;
              const r1 = 18;
              const r2 = 140;
              const x1 = cx + Math.cos(angle) * r1;
              const y1 = cy + Math.sin(angle) * r1;
              const x2 = cx + Math.cos(angle) * r2;
              const y2 = cy + Math.sin(angle) * r2;
              const cpx = cx + Math.cos(angle - 0.25) * 70;
              const cpy = cy + Math.sin(angle - 0.25) * 70;
              return (
                <path
                  key={`b${i}`}
                  d={`M${x1} ${y1} Q${cpx} ${cpy} ${x2} ${y2}`}
                  strokeOpacity="0.35"
                />
              );
            })}
          </g>

          {/* Optic disc */}
          <circle cx="200" cy="200" r="32" fill="url(#optic)" />
          <circle
            cx="200"
            cy="200"
            r="32"
            fill="none"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="0.6"
          />

          {/* Macula */}
          <circle cx="260" cy="220" r="28" fill="url(#macula)" />
        </svg>
      </div>

      {/* Scanning crosshair */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/70">
          <span className="absolute inset-1 rounded-full bg-cyan-300/80" />
        </div>
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="h-px w-40 bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent" />
        </div>
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rotate-90">
          <div className="h-px w-40 bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent" />
        </div>
      </div>

      {/* Floating tag pills */}
      <div className="absolute left-2 top-4 hidden rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[10px] uppercase tracking-widest text-white/70 backdrop-blur-md sm:block">
        Vessel Extraction
      </div>
      <div className="absolute right-2 bottom-6 hidden rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[10px] uppercase tracking-widest text-white/70 backdrop-blur-md sm:block">
        224 × 224
      </div>

      {/* Scan line */}
      <div
        className="pointer-events-none absolute inset-12 overflow-hidden rounded-full"
        aria-hidden
      >
        <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-300/80 to-transparent animate-scan-line" />
      </div>
    </div>
  );
}
