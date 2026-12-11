import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "home" ADD COLUMN "role" varchar;
  ALTER TABLE "home" ADD COLUMN "location" varchar;
  ALTER TABLE "home" ADD COLUMN "availability" varchar;
  ALTER TABLE "home" ADD COLUMN "intro_bold" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "home" DROP COLUMN "role";
  ALTER TABLE "home" DROP COLUMN "location";
  ALTER TABLE "home" DROP COLUMN "availability";
  ALTER TABLE "home" DROP COLUMN "intro_bold";`)
}
