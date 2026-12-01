import { readPreference, writePreference } from "../../../shared/lib/index.ts";

export function getLastProject(viewer: string, orgId: string) {
  return readPreference(`workspace:${viewer}:${orgId}:project`);
}
export function rememberProject(viewer: string, orgId: string, id: string) {
  writePreference(`workspace:${viewer}:${orgId}:project`, id);
}
