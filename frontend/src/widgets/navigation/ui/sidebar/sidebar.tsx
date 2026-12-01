"use client";

import { useTranslations } from "next-intl";

import { Menu } from "lucide-react";
import { useState } from "react";
import { useGetOrganizations } from "@/entities/organization/model";
import { useOrganizationSelection } from "@/features/organization/model";
import { Button, Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/shared/ui";
import { AccountMenu } from "@/widgets/user/ui";
import { SidebarNavigation } from "../sidebar-navigation/sidebar-navigation";
import type { SidebarProps } from "./sidebar.props";
import styles from "./sidebar.module.css";

export function Sidebar({ user }: SidebarProps) {
  const t = useTranslations();
  const organizations = useGetOrganizations(user.id);
  const selection = useOrganizationSelection(user.id, organizations);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <aside className={styles.sidebar} aria-label={t("navigation.sidebar")}>
      <div className={styles.desktopNav}>
        <SidebarNavigation viewer={user.id} organizations={organizations} selection={selection} />
      </div>
      <div className={styles.mobileNav}>
        <Dialog open={menuOpen} onOpenChange={setMenuOpen}>
          <DialogTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                aria-label={t("navigation.openNavigation")}
              />
            }
          >
            <Menu aria-hidden />
          </DialogTrigger>
          <DialogContent className={styles.mobileDrawer}>
            <DialogTitle className="sr-only">
              {t("navigation.workspace")}
            </DialogTitle>
            <SidebarNavigation
              viewer={user.id}
              organizations={organizations}
              selection={selection}
              onNavigate={() => setMenuOpen(false)}
            />
          </DialogContent>
        </Dialog>
      </div>
      <AccountMenu user={user} />
    </aside>
  );
}
