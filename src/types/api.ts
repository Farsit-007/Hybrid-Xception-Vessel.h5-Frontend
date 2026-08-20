// API contract — mirrors the documented FastAPI backend (frontend-report.md).

export interface ApiError {
  success: false;
  message: string;
  error: string;
}

export interface RootResponse {
  success: true;
  service: "Retinal Disease Detection API";
  status: "running";
  version: string;
}

export interface HealthResponse {
  success: true;
  status: "healthy";
  model_loaded: boolean;
  model_inputs: string[];
  input_size: "224x224";
  vessel_extraction: "automatic";
}

export type RetinalClassName =
  | "CSCR"
  | "Cataract"
  | "Diabetic Retinopathy"
  | "Disc Edema"
  | "Glaucoma"
  | "Healthy"
  | "Macular Scar"
  | "Retinal Detachment"
  | "Retinitis Pigmentosa";

export const RETINAL_CLASSES: RetinalClassName[] = [
  "CSCR",
  "Cataract",
  "Diabetic Retinopathy",
  "Disc Edema",
  "Glaucoma",
  "Healthy",
  "Macular Scar",
  "Retinal Detachment",
  "Retinitis Pigmentosa",
];

export interface Prediction {
  class_index: number;
  class_name: RetinalClassName;
  confidence: number; // 0..1
  confidence_percentage: number; // 0..100
}

export interface PredictSuccess {
  success: true;
  message: string;
  prediction: Prediction;
}

export type PredictResponse = PredictSuccess | ApiError;
