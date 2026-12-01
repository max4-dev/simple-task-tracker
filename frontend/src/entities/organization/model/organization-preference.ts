import { readPreference, writePreference } from "../../../shared/lib/index.ts";

export function getLastOrganization(viewer: string) {
  return readPreference(`workspace:${viewer}:organization`);
}
export function rememberOrganization(viewer: string, id: string) {
  writePreference(`workspace:${viewer}:organization`, id);
}
