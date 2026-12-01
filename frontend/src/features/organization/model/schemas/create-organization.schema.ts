import { z } from "zod";

export const createOrganizationSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "organization.enterAnOrganizationName")
    .max(100, "organization.nameTooLong"),
  slug: z
    .string()
    .trim()
    .min(3, "organization.slugTooShort")
    .max(64, "organization.slugTooLong")
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "organization.slugFormat",
    ),
});

export type CreateOrganizationValues = z.infer<typeof createOrganizationSchema>;
