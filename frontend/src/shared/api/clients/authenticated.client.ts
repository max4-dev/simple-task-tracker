"use client";

import { AuthInterceptor } from "../transport/auth.interceptor.ts";
import { BrowserSession } from "../session/browser-session.ts";
import { CONFIG } from "../../config/index.ts";

const origin = CONFIG.API_URL;
const browserSession = new BrowserSession(origin);
export const sessionRevisionStore = browserSession.revisions;
export const authenticatedApiClient = new AuthInterceptor(origin, browserSession, (request, init) => {
  if (typeof window === "undefined") throw new Error("Cookie authentication requires a browser");
  return fetch(request, init);
}).api;

export function subscribeToSessionChanges(listener: () => void) {
  return browserSession.subscribe(listener);
}

// An in-memory revision, never a credential or a persisted onboarding flag.
export function getSessionIdentity() {
  return browserSession.current.identity;
}
