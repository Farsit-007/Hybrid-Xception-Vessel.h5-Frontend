"use client";

import { useCallback, useRef, useState } from "react";
import { formatBytes, isAcceptedType, MAX_FILE_SIZE_BYTES } from "@/lib/utils";

interface UploadDropzoneProps {
  file: File | null;
  previewUrl: string | null;
  onFile: (file: File | null) => void;
  disabled?: boolean;
}

export default function UploadDropzone({
  file,
  previewUrl,
  onFile,
  disabled,
}: UploadDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  const validate = (f: File): string | null => {
    if (!isAcceptedType(f.type)) {
      return "Please upload a JPG, PNG, or WEBP image.";
    }
    if (f.size > MAX_FILE_SIZE_BYTES) {
      return "File is too large. Maximum size is 10 MB.";
    }
    if (f.size === 0) {
      return "Please select an image.";
    }
    return null;
  };

  const accept = useCallback(
    (f: File | null) => {
      if (!f) {
        setLocalError(null);
        onFile(null);
        return;
      }
      const err = validate(f);
      if (err) {
        setLocalError(err);
        onFile(null);
        return;
      }
      setLocalError(null);
      onFile(f);
    },
    [onFile]
  );

  return (
    <div className="relative">
      <div
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-disabled={disabled || undefined}
        onClick={() => !disabled && inputRef.current?.click()}
        onKeyDown={(e) => {
          if (disabled) return;
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          if (disabled) return;
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          if (disabled) return;
          e.preventDefault();
          setDragOver(false);
          const dropped = e.dataTransfer.files?.[0] ?? null;
          accept(dropped);
        }}
        className={`group relative flex min-h-[280px] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed p-8 text-center transition-all ${
          dragOver
            ? "border-cyan-400/70 bg-cyan-400/5"
            : "border-white/15 bg-white/[0.03] hover:border-cyan-400/40 hover:bg-white/[0.05]"
        } ${disabled ? "pointer-events-none opacity-60" : ""}`}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-40"
        >
          <div className="absolute inset-0 rounded-2xl [background:conic-gradient(from_180deg_at_50%_50%,rgba(34,211,238,0.15)_0deg,transparent_60deg,rgba(34,211,238,0.15)_180deg,transparent_240deg,rgba(34,211,238,0.15)_360deg)]" />
        </div>

        {file && previewUrl ? (
          <div className="relative w-full">
            <div className="mx-auto max-h-72 w-full overflow-hidden rounded-xl border border-white/10 bg-navy-900/40">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={previewUrl}
                alt="Selected retinal image preview"
                className="mx-auto max-h-72 w-auto object-contain"
              />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-sm text-white/70">
              <div className="inline-flex max-w-[14rem] items-center gap-2 truncate rounded-full border border-white/10 bg-white/5 px-3 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
                <span className="truncate">{file.name}</span>
              </div>
              <span className="text-white/50">{formatBytes(file.size)}</span>
            </div>
            <div className="mt-4 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  accept(null);
                  if (inputRef.current) inputRef.current.value = "";
                }}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-white/80 transition-colors hover:border-white/30 hover:text-white"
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
                Remove image
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  inputRef.current?.click();
                }}
                className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-xs font-medium text-cyan-200 transition-colors hover:border-cyan-300/60 hover:text-white"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-3.5 w-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M4 7h16M4 12h16M4 17h10" />
                </svg>
                Change image
              </button>
            </div>
          </div>
        ) : (
          <div className="relative flex flex-col items-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-200 transition-transform group-hover:-translate-y-0.5">
              <svg
                viewBox="0 0 24 24"
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              >
                <path d="M12 16V4M12 4l-4 4M12 4l4 4" />
                <path d="M4 14v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4" />
              </svg>
            </div>
            <p className="mt-5 font-display text-lg font-medium text-white">
              Drop your retinal image here
            </p>
            <p className="mt-1 text-sm text-white/60">
              or <span className="text-cyan-300">browse from your device</span>
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-[11px] uppercase tracking-wider text-white/45">
              <span className="rounded-md border border-white/10 bg-white/5 px-2 py-1">
                JPG
              </span>
              <span className="rounded-md border border-white/10 bg-white/5 px-2 py-1">
                PNG
              </span>
              <span className="rounded-md border border-white/10 bg-white/5 px-2 py-1">
                WEBP
              </span>
              <span className="ml-1">· up to 10 MB</span>
            </div>
          </div>
        )}

        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0] ?? null;
            accept(f);
            e.target.value = "";
          }}
        />
      </div>

      {localError && (
        <p
          role="alert"
          className="mt-3 rounded-lg border border-rose-400/30 bg-rose-400/10 px-3 py-2 text-sm text-rose-200"
        >
          {localError}
        </p>
      )}
    </div>
  );
}