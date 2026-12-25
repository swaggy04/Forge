-- AlterTable
-- Note: education start/end dates store the first day of the given year.
ALTER TABLE "educations" ADD COLUMN IF NOT EXISTS "city" TEXT;
ALTER TABLE "educations" ADD COLUMN IF NOT EXISTS "state" TEXT;
