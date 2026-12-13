import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_projects_blocks_image_grid_placement" AS ENUM('show', 'story', 'both');
  CREATE TYPE "public"."enum_projects_blocks_image_placement" AS ENUM('show', 'story', 'both');
  ALTER TABLE "projects_blocks_image_grid" ADD COLUMN "placement" "enum_projects_blocks_image_grid_placement" DEFAULT 'show';
  ALTER TABLE "projects_blocks_image" ADD COLUMN "placement" "enum_projects_blocks_image_placement" DEFAULT 'show';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "projects_blocks_image_grid" DROP COLUMN "placement";
  ALTER TABLE "projects_blocks_image" DROP COLUMN "placement";
  DROP TYPE "public"."enum_projects_blocks_image_grid_placement";
  DROP TYPE "public"."enum_projects_blocks_image_placement";`)
}
