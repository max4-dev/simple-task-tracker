import type { ReactNode } from "react";
import { ProtectedLayout } from "@/app/layouts";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return <ProtectedLayout>{children}</ProtectedLayout>;
}
