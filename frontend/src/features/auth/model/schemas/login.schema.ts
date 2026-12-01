import { z } from "zod";
import { emailSchema } from "./email.schema";

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string()
    .min(1, "auth.enterYourPassword")
    .max(128, "auth.passwordTooLong"),
});

export type LoginValues = z.infer<typeof loginSchema>;
