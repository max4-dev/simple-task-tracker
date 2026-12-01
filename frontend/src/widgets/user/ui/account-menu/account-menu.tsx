"use client";

import { useTranslations } from "next-intl";

import { ChevronDown, LogOut, Settings, UserRound } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { authQuery } from "@/features/auth/api";
import { ROUTES } from "@/shared/config";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  toast,
} from "@/shared/ui";
import styles from "./account-menu.module.css";
import type { AccountMenuProps } from "./account-menu.props";

export function AccountMenu({ user }: AccountMenuProps) {
  const t = useTranslations();
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  async function logout() {
    setIsLoggingOut(true);
    try {
      await authQuery.logout();
      router.replace(ROUTES.LOGIN);
    } catch {
      toast.add({
        title: t("auth.couldNotSignOut"),
        description: t("common.connectionError"),
        type: "error",
      });
    } finally {
      setIsLoggingOut(false);
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={styles.account}
        disabled={isLoggingOut}
        aria-label={t("user.profileMenu")}
      >
        <span className={styles.avatar}>
          <UserRound size={18} aria-hidden />
        </span>
        <span className={styles.accountText}>
          <strong>{user.name}</strong>
          <span>{user.email}</span>
        </span>
        <ChevronDown size={14} aria-hidden />
      </DropdownMenuTrigger>
      <DropdownMenuContent side="top" align="start" className="min-w-56">
        <DropdownMenuItem onClick={() => router.push(ROUTES.PROFILE)}>
          <UserRound aria-hidden />
          {t("user.myProfile")}
        </DropdownMenuItem>
        <DropdownMenuItem render={<Link href={ROUTES.SETTINGS} />}>
          <Settings aria-hidden />
          {t("settings.settings")}
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={() => {
            void logout();
          }}
          disabled={isLoggingOut}
        >
          <LogOut aria-hidden />
          {t("auth.signOut")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
