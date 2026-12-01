import { z } from "zod";
import { emailSchema } from "./email.schema";

export const registerSchema = z.object({
  name: z.string().trim()
    .min(1, "auth.enterYourName")
    .max(100, "auth.nameTooLong"),
  email: emailSchema,
  password: z.string()
    .min(12, "auth.passwordTooShort")
    .max(128, "auth.passwordTooLong"),
});

export type RegisterValues = z.infer<typeof registerSchema>;
