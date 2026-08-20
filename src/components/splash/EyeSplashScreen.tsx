"use client";

import { useEffect, useState } from "react";

const TOTAL_MS = 3600;

export default function EyeSplashScreen() {
  const [shouldRender, setShouldRender] = useState(false);
  const [fadingOut, setFadingOut] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setPrefersReducedMotion(reduced);
    setShouldRender(true);
  }, []);

  useEffect(() => {
    if (!shouldRender) return;
    const timer = window.setTimeout(() => {
      setFadingOut(true);
    }, prefersReducedMotion ? 0 : TOTAL_MS);

    return () => window.clearTimeout(timer);
  }, [shouldRender, prefersReducedMotion]);

  useEffect(() => {
    if (!fadingOut) return;
    const timer = window.setTimeout(() => setShouldRender(false), 700);
    return () => window.clearTimeout(timer);
  }, [fadingOut]);

  if (!shouldRender) return null;

  const reduced = prefersReducedMotion;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading RetinaAI"
      className={`fixed inset-0 z-[100] flex items-center justify-center transition-opacity duration-700 ${
        fadingOut ? "opacity-0" : "opacity-100"
      }`}
      style={{
        background:
          "radial-gradient(ellipse at center, #0c1c3a 0%, #050c1f 65%, #02050f 100%)",
      }}
    >
      <div className="relative flex flex-col items-center">
        <div className="relative h-44 w-80 sm:h-56 sm:w-[26rem]">
          <svg
            viewBox="0 0 320 200"
            className="absolute inset-0 h-full w-full"
            aria-hidden
          >
            <defs>
              <radialGradient id="irisGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#7dd3fc" />
                <stop offset="55%" stopColor="#22d3ee" />
                <stop offset="100%" stopColor="#0e7490" />
              </radialGradient>
              <radialGradient id="irisInner" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#0c1c3a" />
                <stop offset="100%" stopColor="#020617" />
              </radialGradient>
              <linearGradient id="lid" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#050c1f" />
                <stop offset="100%" stopColor="#0a1a36" />
              </linearGradient>
              <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="6" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <path
              d="M10 100 Q160 -10 310 100 Q160 210 10 100 Z"
              fill="#f8fafc"
              fillOpacity="0.04"
              stroke="rgba(125,211,252,0.35)"
              strokeWidth="1"
            />

            <g
              style={{
                transformOrigin: "160px 100px",
                animation: reduced
                  ? "none"
                  : "irisReveal 1.6s ease-out 1.4s forwards",
                opacity: reduced ? 1 : 0,
              }}
            >
              <circle
                cx="160"
                cy="100"
                r="46"
                fill="url(#irisGrad)"
                filter="url(#glow)"
              />
              <circle cx="160" cy="100" r="22" fill="url(#irisInner)" />
              <circle cx="160" cy="100" r="6" fill="#0a0a0a" />
              {Array.from({ length: 18 }).map((_, i) => {
                const angle = (i / 18) * Math.PI * 2;
                const x1 = 160 + Math.cos(angle) * 18;
                const y1 = 100 + Math.sin(angle) * 18;
                const x2 = 160 + Math.cos(angle) * 42;
                const y2 = 100 + Math.sin(angle) * 42;
                return (
                  <line
                    key={i}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="rgba(255,255,255,0.18)"
                    strokeWidth="1"
                  />
                );
              })}
            </g>

            <g
              style={{
                transformOrigin: "160px 100px",
                animation: reduced
                  ? "none"
                  : "scanPulse 2.2s ease-in-out 2.6s infinite",
                opacity: reduced ? 0.5 : 0,
              }}
            >
              <circle
                cx="160"
                cy="100"
                r="60"
                fill="none"
                stroke="rgba(34,211,238,0.6)"
                strokeWidth="1"
                strokeDasharray="6 6"
              />
              <circle
                cx="160"
                cy="100"
                r="78"
                fill="none"
                stroke="rgba(34,211,238,0.25)"
                strokeWidth="1"
              />
            </g>

            <g
              style={{
                animation: reduced
                  ? "none"
                  : "lidTopOpen 1.6s cubic-bezier(0.65, 0, 0.35, 1) 0.1s forwards",
              }}
            >
              <path
                d="M10 100 Q160 -10 310 100 L310 100 L10 100 Z"
                fill="url(#lid)"
                style={{ transformOrigin: "160px 100px" }}
              />
            </g>
            <g
              style={{
                animation: reduced
                  ? "none"
                  : "lidBottomOpen 1.6s cubic-bezier(0.65, 0, 0.35, 1) 0.1s forwards",
              }}
            >
              <path
                d="M10 100 Q160 210 310 100 L310 100 L10 100 Z"
                fill="url(#lid)"
                style={{ transformOrigin: "160px 100px" }}
              />
            </g>

            <path
              d="M10 100 Q160 -10 310 100"
              fill="none"
              stroke="rgba(125,211,252,0.5)"
              strokeWidth="1.4"
              style={{
                animation: reduced
                  ? "none"
                  : "lashAppear 0.6s ease-out 1.6s forwards",
                opacity: reduced ? 1 : 0,
              }}
            />
            <path
              d="M10 100 Q160 210 310 100"
              fill="none"
              stroke="rgba(125,211,252,0.5)"
              strokeWidth="1.4"
              style={{
                animation: reduced
                  ? "none"
                  : "lashAppear 0.6s ease-out 1.6s forwards",
                opacity: reduced ? 1 : 0,
              }}
            />
          </svg>
        </div>

        <div
          className="mt-10 flex flex-col items-center"
          style={{
            animation: reduced
              ? "none"
              : "brandFade 1s ease-out 2.4s forwards",
            opacity: reduced ? 1 : 0,
          }}
        >
          <div className="text-[10px] font-medium uppercase tracking-[0.4em] text-cyan-300/80">
            AI-Powered Retinal Analysis
          </div>
          <div className="mt-2 font-display text-2xl font-semibold tracking-tight text-white">
            RetinaAI
          </div>
        </div>

        <style jsx>{`
          @keyframes lidTopOpen {
            0% {
              transform: translateY(0);
            }
            60% {
              transform: translateY(-110%);
            }
            100% {
              transform: translateY(-110%);
            }
          }
          @keyframes lidBottomOpen {
            0% {
              transform: translateY(0);
            }
            60% {
              transform: translateY(110%);
            }
            100% {
              transform: translateY(110%);
            }
          }
          @keyframes irisReveal {
            0% {
              opacity: 0;
              transform: scale(0.4);
            }
            100% {
              opacity: 1;
              transform: scale(1);
            }
          }
          @keyframes scanPulse {
            0%,
            100% {
              opacity: 0.5;
              transform: scale(1);
            }
            50% {
              opacity: 1;
              transform: scale(1.08);
            }
          }
          @keyframes lashAppear {
            to {
              opacity: 1;
            }
          }
          @keyframes brandFade {
            to {
              opacity: 1;
              transform: translateY(0);
            }
            from {
              transform: translateY(8px);
            }
          }
        `}</style>
      </div>
    </div>
  );
}