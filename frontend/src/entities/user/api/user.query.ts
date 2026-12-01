import { authenticatedApiClient } from "@/shared/api";
import { userApi } from "./user.api";
import type { CurrentUser } from "./types/user.types";

export const userQuery = {
  getCurrentUser: (signal?: AbortSignal) =>
    authenticatedApiClient.get(userApi.profile, { signal }).json<CurrentUser>(),
};
