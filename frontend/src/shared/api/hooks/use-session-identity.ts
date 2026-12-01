"use client";

import { useStore } from "zustand";
import { sessionRevisionStore } from "../clients/authenticated.client.ts";

export function useSessionIdentity() {
  return useStore(sessionRevisionStore, (stamp) => stamp.identity);
}
