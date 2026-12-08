import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_projects_lane" AS ENUM('design', 'engineering');
  CREATE TYPE "public"."enum_projects_cover_aspect" AS ENUM('3/2', '4/3', '5/4', '1/1', '4/5', '16/10');
  CREATE TYPE "public"."enum_about_experience_lane" AS ENUM('design', 'engineering', 'both');
  CREATE TYPE "public"."enum_about_skills_lane" AS ENUM('design', 'engineering', 'both');
  CREATE TABLE "projects_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL,
  	"label" varchar NOT NULL
  );
  
  ALTER TABLE "projects" ADD COLUMN "lane" "enum_projects_lane";
  ALTER TABLE "projects" ADD COLUMN "role" varchar;
  ALTER TABLE "projects" ADD COLUMN "brand_color" varchar;
  ALTER TABLE "projects" ADD COLUMN "cover_video_id" integer;
  ALTER TABLE "projects" ADD COLUMN "cover_aspect" "enum_projects_cover_aspect" DEFAULT '4/3';
  ALTER TABLE "projects" ADD COLUMN "wip" boolean DEFAULT false;
  ALTER TABLE "projects" ADD COLUMN "tldr" varchar;
  ALTER TABLE "about_experience" ADD COLUMN "lane" "enum_about_experience_lane";
  ALTER TABLE "about_skills" ADD COLUMN "lane" "enum_about_skills_lane";
  ALTER TABLE "projects_stats" ADD CONSTRAINT "projects_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "projects_stats_order_idx" ON "projects_stats" USING btree ("_order");
  CREATE INDEX "projects_stats_parent_id_idx" ON "projects_stats" USING btree ("_parent_id");
  ALTER TABLE "projects" ADD CONSTRAINT "projects_cover_video_id_media_id_fk" FOREIGN KEY ("cover_video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "projects_cover_video_idx" ON "projects" USING btree ("cover_video_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "projects_stats" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "projects_stats" CASCADE;
  ALTER TABLE "projects" DROP CONSTRAINT "projects_cover_video_id_media_id_fk";
  
  DROP INDEX "projects_cover_video_idx";
  ALTER TABLE "projects" DROP COLUMN "lane";
  ALTER TABLE "projects" DROP COLUMN "role";
  ALTER TABLE "projects" DROP COLUMN "brand_color";
  ALTER TABLE "projects" DROP COLUMN "cover_video_id";
  ALTER TABLE "projects" DROP COLUMN "cover_aspect";
  ALTER TABLE "projects" DROP COLUMN "wip";
  ALTER TABLE "projects" DROP COLUMN "tldr";
  ALTER TABLE "about_experience" DROP COLUMN "lane";
  ALTER TABLE "about_skills" DROP COLUMN "lane";
  DROP TYPE "public"."enum_projects_lane";
  DROP TYPE "public"."enum_projects_cover_aspect";
  DROP TYPE "public"."enum_about_experience_lane";
  DROP TYPE "public"."enum_about_skills_lane";`)
}
