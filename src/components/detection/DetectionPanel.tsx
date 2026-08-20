"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import HealthStatus from "./HealthStatus";
import UploadDropzone from "./UploadDropzone";
import AnalyzeButton from "./AnalyzeButton";
import PredictionResult from "./PredictionResult";
import ErrorBanner from "./ErrorBanner";
import { ApiClientError, predictImage } from "@/lib/api";
import { useHealth } from "@/lib/health";
import type { PredictSuccess } from "@/types/api";
import { isAcceptedType, MAX_FILE_SIZE_BYTES } from "@/lib/utils";

function makeLocalError(message: string, retryable = true) {
  return {
    kind: "local" as const,
    title: "Action required",
    message,
    retryable,
    detail: undefined as string | undefined,
  };
}

export default function DetectionPanel() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [result, setResult] = useState<PredictSuccess | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<unknown>(null);

  const health = useHealth();
  const modelReady = health.status === "ok" && health.data.model_loaded;

  const previewUrlRef = useRef<string | null>(null);
  useEffect(() => {
    return () => {
      if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    };
  }, []);

  const handleFile = useCallback((next: File | null) => {
    setResult(null);
    setError(null);
    if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    if (!next) {
      previewUrlRef.current = null;
      setFile(null);
      setPreviewUrl(null);
      return;
    }
    const url = URL.createObjectURL(next);
    previewUrlRef.current = url;
    setFile(next);
    setPreviewUrl(url);
  }, []);

  const handleAnalyze = useCallback(async () => {
    if (!file) {
      setError(makeLocalError("Please select an image."));
      return;
    }
    if (!isAcceptedType(file.type)) {
      setError(makeLocalError("Please upload a JPG, PNG, or WEBP image."));
      return;
    }
    if (file.size === 0) {
      setError(makeLocalError("Please select an image."));
      return;
    }
    if (file.size > MAX_FILE_SIZE_BYTES) {
      setError(makeLocalError("File is too large. Maximum size is 10 MB."));
      return;
    }
    if (!modelReady) {
      setError(
        makeLocalError(
          "The AI model is currently unavailable. Please try again later.",
        ),
      );
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await predictImage(file);
      setResult(data);
    } catch (e) {
      if (e instanceof ApiClientError) {
        setError(e);
      } else {
        setError(new Error("Something went wrong. Please try again."));
      }
    } finally {
      setLoading(false);
    }
  }, [file, modelReady]);

  const handleReset = useCallback(() => {
    if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    previewUrlRef.current = null;
    setFile(null);
    setPreviewUrl(null);
    setResult(null);
    setError(null);
  }, []);

  const handleRetry = useCallback(() => {
    setError(null);
    if (file && modelReady) void handleAnalyze();
  }, [file, modelReady, handleAnalyze]);

  const helper = useMemo(() => {
    if (health.status === "loading") return "Connecting to AI service…";
    if (health.status === "down") return "AI service unavailable.";
    if (!health.data.model_loaded)
      return "Model not loaded — analysis disabled.";
    return null;
  }, [health]);

  return (
    <section
      id="detection"
      className="relative mx-auto mt-16 pt-48 pb-20 max-w-5xl px-6 lg:px-10"
    >
      <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md sm:p-10">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="text-xs font-medium uppercase tracking-[0.3em] text-cyan-300/80">
              Detection
            </div>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Analyze Your Retinal Image
            </h2>
            <p className="mt-2 max-w-xl text-sm text-white/60">
              Upload a retinal fundus image and let the AI analyze it. The
              backend automatically extracts retinal vessels before inference.
            </p>
          </div>
          <HealthStatus />
        </div>

        <div className="mt-8">
          <UploadDropzone
            file={file}
            previewUrl={previewUrl}
            onFile={handleFile}
            disabled={loading || !modelReady}
          />
        </div>

        {helper && !result && (
          <p className="mt-4 text-xs text-white/55">{helper}</p>
        )}

        {error ? (
          <ErrorBanner
            error={error}
            onRetry={
              file && modelReady && !loading ? handleRetry : undefined
            }
            onDismiss={() => setError(null)}
          />
        ) : null}

        {!result && (
          <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
            <div className="flex items-center gap-2 text-xs text-white/45">
              <span className="inline-flex h-1.5 w-1.5 rounded-full bg-cyan-300/70" />
              The image is sent only to the configured AI backend and is not
              stored.
            </div>
            <AnalyzeButton
              loading={loading}
              disabled={!file || loading || !modelReady}
              onClick={handleAnalyze}
            />
          </div>
        )}

        {result && <PredictionResult result={result} onReset={handleReset} />}
      </div>
    </section>
  );
}