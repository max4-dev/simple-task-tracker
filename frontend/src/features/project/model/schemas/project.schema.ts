import { z } from "zod";

export const projectSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "project.enterAProjectName")
    .max(100, "project.nameTooLong"),
  slug: z
    .string()
    .trim()
    .min(3, "project.slugLength")
    .max(64, "project.slugLength")
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "project.slugFormat",
    ),
  taskPrefix: z
    .string()
    .trim()
    .max(32, "common.checkTheFormFields")
    .regex(
      /^[A-Za-z][A-Za-z0-9]*(?:-[A-Za-z0-9]+)*$/,
      "project.prefixFormat",
    ),
  description: z
    .string()
    .trim()
    .max(10000, "common.checkTheFormFields")
    .transform((value) => value || null),
});
