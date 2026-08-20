"use client";

import { useEffect, useState } from "react";
import { ApiClientError, getHealth } from "@/lib/api";
import type { HealthResponse } from "@/types/api";

export type HealthState =
  | { status: "loading" }
  | { status: "ok"; data: HealthResponse }
  | { status: "down"; message: string };

let cachedState: HealthState = { status: "loading" };
const subscribers = new Set<(s: HealthState) => void>();
let inflight: Promise<void> | null = null;

function setState(next: HealthState) {
  cachedState = next;
  subscribers.forEach((cb) => cb(next));
}

async function fetchOnce() {
  try {
    const data = await getHealth();
    setState({ status: "ok", data });
  } catch (e) {
    const msg =
      e instanceof ApiClientError
        ? e.message
        : "Unable to reach the AI service.";
    setState({ status: "down", message: msg });
  }
}

function ensureFetch() {
  if (inflight) return inflight;
  inflight = fetchOnce().finally(() => {
    inflight = null;
  });
  return inflight;
}

/**
 * Subscribes to a single shared health probe. The first mount triggers the
 * request; subsequent mounts re-use the cached result and re-render via
 * subscribers. No duplicate network calls.
 */
export function useHealth(): HealthState {
  const [state, setLocal] = useState<HealthState>(cachedState);

  useEffect(() => {
    if (cachedState.status === "loading") {
      void ensureFetch();
    }
    const cb = (s: HealthState) => setLocal(s);
    subscribers.add(cb);
    return () => {
      subscribers.delete(cb);
    };
  }, []);

  return state;
}