import type {
  ApiError,
  HealthResponse,
  PredictResponse,
  PredictSuccess,
  RootResponse,
} from "@/types/api";

// The FastAPI backend (per the documentation) does NOT configure CORS.
// To avoid browser-side CORS failures we proxy requests through Next.js
// rewrites (see next.config.js) and always call "/api/backend/*".
// The fallback URL is the documented production URL.
const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  "https://hybrid-xception-vessel-h5.onrender.com";

const PROXY_PATH = "/api/backend";

export type ApiFailureKind =
  | "network"
  | "server-overloaded" // 502 / 503 / 504 — backend crashed, ran out of memory, etc.
  | "server-error" // 500
  | "validation" // 400 — invalid image
  | "request" // 422 — malformed request
  | "unknown";

export interface OverloadedDetails {
  status: number;
  statusText: string;
  whatHappened: string;
  whyItHappens: string;
  whatToDo: string;
  technical: string[];
}

export interface ApiFailure {
  kind: ApiFailureKind;
  status?: number;
  statusText?: string;
  title: string;
  message: string;
  detail?: string;
  endpoint?: string;
  method?: string;
  timestamp?: string;
  overloaded?: OverloadedDetails;
}

export class ApiClientError extends Error {
  status?: number;
  isNetwork: boolean;
  failure: ApiFailure;

  constructor(failure: ApiFailure) {
    super(failure.message);
    this.name = "ApiClientError";
    this.status = failure.status;
    this.isNetwork = failure.kind === "network";
    this.failure = failure;
  }
}

function buildUrl(path: string): string {
  if (typeof window === "undefined" && process.env.NEXT_PUBLIC_API_BASE_URL) {
    return `${API_BASE}${path}`;
  }
  return `${PROXY_PATH}${path}`;
}

async function safeJson<T>(res: Response): Promise<T | null> {
  try {
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function getRoot(): Promise<RootResponse> {
  try {
    const res = await fetch(buildUrl("/"), { method: "GET" });
    if (!res.ok) {
      throw new ApiClientError({
        kind: "unknown",
        status: res.status,
        statusText: res.statusText,
        title: "Service unavailable",
        message: `The AI service is currently unavailable (HTTP ${res.status} ${res.statusText}).`,
        endpoint: "/",
        method: "GET",
        timestamp: new Date().toISOString(),
      });
    }
    return (await safeJson<RootResponse>(res)) as RootResponse;
  } catch (e) {
    if (e instanceof ApiClientError) throw e;
    throw new ApiClientError({
      kind: "network",
      title: "Connection failed",
      message: "Unable to connect to the AI service.",
      endpoint: "/",
      method: "GET",
      timestamp: new Date().toISOString(),
    });
  }
}

export async function getHealth(): Promise<HealthResponse> {
  try {
    const res = await fetch(buildUrl("/health"), {
      method: "GET",
      cache: "no-store",
    });
    if (!res.ok) {
      throw new ApiClientError({
        kind: "unknown",
        status: res.status,
        statusText: res.statusText,
        title: "Health check failed",
        message: `Health endpoint returned HTTP ${res.status} ${res.statusText}.`,
        endpoint: "/health",
        method: "GET",
        timestamp: new Date().toISOString(),
      });
    }
    return (await safeJson<HealthResponse>(res)) as HealthResponse;
  } catch (e) {
    if (e instanceof ApiClientError) throw e;
    throw new ApiClientError({
      kind: "network",
      title: "Connection failed",
      message: "Unable to reach the AI service.",
      endpoint: "/health",
      method: "GET",
      timestamp: new Date().toISOString(),
    });
  }
}

function overloadedDetails(
  status: number,
  bodyError?: string,
): OverloadedDetails {
  const statusText =
    status === 502
      ? "Bad Gateway"
      : status === 503
      ? "Service Unavailable"
      : status === 504
      ? "Gateway Timeout"
      : "Server Error";

  return {
    status,
    statusText,
    whatHappened:
      status === 504
        ? "The AI server didn't respond in time."
        : "The AI server isn't responding right now.",
    whyItHappens:
      "The backend is hosted on free infrastructure and may have run out of memory or be waking up from sleep.",
    whatToDo:
      "Please try again in a few minutes — the service usually comes back shortly.",
    technical: [
      `HTTP ${status} ${statusText}`,
      bodyError ? `Server: ${bodyError}` : "Server: (no message)",
    ],
  };
}

function failureFromStatus(
  status: number,
  statusText: string,
  bodyMessage?: string,
  bodyError?: string,
  endpoint?: string,
  method?: string,
): ApiFailure {
  if (status === 502 || status === 503 || status === 504) {
    return {
      kind: "server-overloaded",
      status,
      statusText,
      title:
        status === 504
          ? "AI server timed out"
          : "AI server unavailable",
      message:
        bodyMessage ||
        (status === 504
          ? "The AI server didn't respond in time. Please try again in a few minutes."
          : "The AI server isn't responding right now. Please try again in a few minutes."),
      detail: bodyError,
      endpoint: endpoint ?? "/predict",
      method: method ?? "POST",
      timestamp: new Date().toISOString(),
      overloaded: overloadedDetails(status, bodyError),
    };
  }
  if (status === 500) {
    return {
      kind: "server-error",
      status,
      statusText,
      title: "Prediction failed",
      message:
        bodyMessage ||
        "Prediction failed due to a server error. Please try again.",
      detail: bodyError,
      endpoint: endpoint ?? "/predict",
      method: method ?? "POST",
      timestamp: new Date().toISOString(),
    };
  }
  if (status === 400) {
    return {
      kind: "validation",
      status,
      statusText,
      title: "Invalid image",
      message:
        bodyError ||
        bodyMessage ||
        "Invalid image file. Please upload a valid JPG, PNG, or WEBP image.",
      detail: bodyError,
      endpoint: endpoint ?? "/predict",
      method: method ?? "POST",
      timestamp: new Date().toISOString(),
    };
  }
  if (status === 422) {
    return {
      kind: "request",
      status,
      statusText,
      title: "Upload request rejected",
      message:
        "The upload request was rejected by the server. Please reselect your image and try again.",
      detail: bodyError,
      endpoint: endpoint ?? "/predict",
      method: method ?? "POST",
      timestamp: new Date().toISOString(),
    };
  }
  return {
    kind: "unknown",
    status,
    statusText,
    title: "Prediction failed",
    message:
      bodyMessage ||
      `Unexpected error (HTTP ${status} ${statusText}). Please try again.`,
    detail: bodyError,
    endpoint: endpoint ?? "/predict",
    method: method ?? "POST",
    timestamp: new Date().toISOString(),
  };
}

export async function predictImage(file: File): Promise<PredictSuccess> {
  const form = new FormData();
  form.append("image_file", file);

  let res: Response;
  try {
    res = await fetch(buildUrl("/predict"), {
      method: "POST",
      body: form,
    });
  } catch {
    throw new ApiClientError({
      kind: "network",
      title: "Connection failed",
      message:
        "Unable to connect to the AI service. Please check your connection and try again.",
      endpoint: "/predict",
      method: "POST",
      timestamp: new Date().toISOString(),
    });
  }

  const data = await safeJson<PredictResponse>(res);

  if (!res.ok || !data || !data.success) {
    const errBody = data && !data.success ? data : undefined;
    throw new ApiClientError(
      failureFromStatus(
        res.status,
        res.statusText,
        errBody?.message,
        (errBody as ApiError | undefined)?.error,
        "/predict",
        "POST",
      ),
    );
  }

  return data;
}