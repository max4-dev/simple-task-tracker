import { HTTPError } from "ky";

export function isResourceUnavailable(error: unknown) {
  return error instanceof HTTPError && [400, 403, 404].includes(error.response.status);
}
