import { HTTPError } from "ky";
import { ZodError } from "zod";

export function getProjectError(error: unknown) {
  if (error instanceof ZodError) {
    const key = error.issues[0]?.message;
    return key?.startsWith("project.") ? key : "common.checkTheFormFields";
  }
  if (error instanceof Error && error.message === "project.columnOrderChanged") return "project.columnOrderChanged";
  if (error instanceof HTTPError) {
    if ((error.data as { code?: string } | undefined)?.code === "INVALID_PASSWORD") return "auth.invalidPassword";
    if (error.response.status === 400) return "common.checkTheFormFields";
    if (error.response.status === 404) return "common.dataChanged";
    if (error.response.status === 429)
      return "common.rateLimited";
    if (error.response.status >= 500)
      return "common.serviceUnavailable";
    if (error.response.status === 403) return "common.accessDenied";
    if (error.response.status === 409) return "common.dataChanged";
  }
  return "common.requestFailed";
}
