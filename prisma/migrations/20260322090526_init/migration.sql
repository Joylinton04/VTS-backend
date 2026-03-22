/*
  Warnings:

  - The values [240p] on the enum `Resolution` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "Resolution_new" AS ENUM ('1080p', '720p', '480p', '360p');
ALTER TABLE "TranscodingJob" ALTER COLUMN "target_resolution" TYPE "Resolution_new" USING ("target_resolution"::text::"Resolution_new");
ALTER TYPE "Resolution" RENAME TO "Resolution_old";
ALTER TYPE "Resolution_new" RENAME TO "Resolution";
DROP TYPE "public"."Resolution_old";
COMMIT;
