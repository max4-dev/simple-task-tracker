-- Only newly seeded columns have a known default name. Preserve all existing team labels.
ALTER TABLE "app"."TaskStatus" ADD COLUMN "defaultNameKey" "app"."TaskStatusCategory";
