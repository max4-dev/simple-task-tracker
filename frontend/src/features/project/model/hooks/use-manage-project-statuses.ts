"use client";

import { useTranslations } from "next-intl";

import { useQueryClient } from "@tanstack/react-query";
import { useRef, useState } from "react";
import { boardQuery } from "@/entities/board/api";
import { getColumnOrderOptions } from "@/entities/board/model";
import { projectQuery, type StatusFields } from "@/entities/project/api";
import { projectKeys, useGetProjectStatuses } from "@/entities/project/model";
import { getProjectError } from "../get-project-error";
import { moveStatus } from "../move-status";

export function useManageProjectStatuses(viewer: string, orgId: string, projectId: string) {
  const t = useTranslations();
  const cache = useQueryClient();
  const statuses = useGetProjectStatuses(viewer, orgId, projectId);
  const refresh = () =>
    cache.invalidateQueries({
      queryKey: projectKeys.statuses(viewer, orgId, projectId),
    });
  const items = statuses.data ?? [];
  const [moving, setMoving] = useState(false);
  const [error, setError] = useState("");
  const busy = useRef(false);

  async function move(index: number, direction: -1 | 1) {
    if (busy.current) return;
    busy.current = true;
    setMoving(true);
    setError("");
    try {
      const order = await cache.fetchQuery(
        getColumnOrderOptions(viewer, orgId, projectId),
      );
      const ids = items.map((status) => status.id);
      if (
        order.statusIds.length !== ids.length ||
        ids.some((id, i) => id !== order.statusIds[i])
      ) {
        setError(
          t("project.statusOrderChanged"),
        );
      } else {
        await boardQuery.reorderColumns(
          orgId,
          projectId,
          order.revision,
          moveStatus(ids, index, direction),
        );
      }
    } catch (cause) {
      setError(t(getProjectError(cause)));
    } finally {
      await refresh();
      busy.current = false;
      setMoving(false);
    }
  }

  async function save(fields: StatusFields, id?: string) {
    await projectQuery.saveStatus(orgId, projectId, id, fields);
    await refresh();
  }

  async function remove(statusId: string, replacementId?: string) {
    await projectQuery.removeStatus(orgId, projectId, statusId, replacementId);
    await refresh();
  }

  return { statuses, items, moving, error, move, save, remove };
}
