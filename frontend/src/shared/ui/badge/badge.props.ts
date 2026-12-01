import type { VariantProps } from "class-variance-authority";
import type { badgeVariants } from "./badge.variants";
import type { useRender } from "@base-ui/react/use-render";

export type BadgeProps = useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>;
