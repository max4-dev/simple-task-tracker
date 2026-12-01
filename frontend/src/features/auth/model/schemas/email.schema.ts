import { z } from "zod";

export const emailSchema = z.string()
  .trim()
  .toLowerCase()
  .min(1, "auth.enterYourEmail")
  .max(254, "auth.emailAddressIsTooLong")
  .email("auth.enterAValidEmailAddress");
