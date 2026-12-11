import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "projects" ADD COLUMN "client" varchar;
  ALTER TABLE "projects" ADD COLUMN "stage" varchar;
  ALTER TABLE "projects" ADD COLUMN "stat_value" varchar;
  ALTER TABLE "projects" ADD COLUMN "stat_label" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "projects" DROP COLUMN "client";
  ALTER TABLE "projects" DROP COLUMN "stage";
  ALTER TABLE "projects" DROP COLUMN "stat_value";
  ALTER TABLE "projects" DROP COLUMN "stat_label";`)
}
