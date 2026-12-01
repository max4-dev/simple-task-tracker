import type { ComponentProps } from "react";

export type CardProps = ComponentProps<"div"> & { size?: "default" | "sm" };

export type CardHeaderProps = ComponentProps<"div">;

export type CardTitleProps = ComponentProps<"div">;

export type CardDescriptionProps = ComponentProps<"div">;

export type CardActionProps = ComponentProps<"div">;

export type CardContentProps = ComponentProps<"div">;

export type CardFooterProps = ComponentProps<"div">;
