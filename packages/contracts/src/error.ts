export interface AppError {
  kind: "validation" | "not_found" | "conflict";
  field?: string;
  message: string;
}
