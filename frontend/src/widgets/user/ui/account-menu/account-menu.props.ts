import type { CurrentUser } from "@/entities/user/api";

export type AccountMenuProps = { user: Pick<CurrentUser, "name" | "email"> };
