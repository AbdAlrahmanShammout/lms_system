-- AlterTable
ALTER TABLE "exam_instances" ADD COLUMN "start_form_id" INTEGER;
ALTER TABLE "exam_instances" ADD COLUMN "end_form_id" INTEGER;

-- Backfill existing one-way form links onto exam instances.
UPDATE "exam_instances"
SET "start_form_id" = "linked_start_forms"."start_form_id"
FROM (
    SELECT "exam_instance_id", MIN("start_form_id") AS "start_form_id"
    FROM "start_forms"
    WHERE "exam_instance_id" IS NOT NULL
    GROUP BY "exam_instance_id"
) AS "linked_start_forms"
WHERE "exam_instances"."exam_instance_id" = "linked_start_forms"."exam_instance_id";

UPDATE "exam_instances"
SET "end_form_id" = "linked_end_forms"."end_form_id"
FROM (
    SELECT "exam_instance_id", MIN("end_form_id") AS "end_form_id"
    FROM "end_forms"
    WHERE "exam_instance_id" IS NOT NULL
    GROUP BY "exam_instance_id"
) AS "linked_end_forms"
WHERE "exam_instances"."exam_instance_id" = "linked_end_forms"."exam_instance_id";

-- DropForeignKey
ALTER TABLE "start_forms" DROP CONSTRAINT "start_forms_exam_instance_id_fkey";
ALTER TABLE "end_forms" DROP CONSTRAINT "end_forms_exam_instance_id_fkey";

-- AlterTable
ALTER TABLE "start_forms" DROP COLUMN "exam_instance_id";
ALTER TABLE "end_forms" DROP COLUMN "exam_instance_id";

-- AddForeignKey
ALTER TABLE "exam_instances" ADD CONSTRAINT "exam_instances_start_form_id_fkey" FOREIGN KEY ("start_form_id") REFERENCES "start_forms"("start_form_id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "exam_instances" ADD CONSTRAINT "exam_instances_end_form_id_fkey" FOREIGN KEY ("end_form_id") REFERENCES "end_forms"("end_form_id") ON DELETE SET NULL ON UPDATE CASCADE;
