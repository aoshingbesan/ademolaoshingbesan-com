import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_projects_blocks_image_grid_columns" AS ENUM('1', '2');
  CREATE TABLE "projects_team" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"line" varchar NOT NULL
  );
  
  CREATE TABLE "projects_tools" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"line" varchar NOT NULL
  );
  
  CREATE TABLE "projects_what_i_did" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"line" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_text_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"body" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_stat_row_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL,
  	"label" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_stat_row" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"citation" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_image_grid_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer NOT NULL,
  	"title" varchar,
  	"caption" varchar
  );
  
  CREATE TABLE "projects_blocks_image_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"columns" "enum_projects_blocks_image_grid_columns" DEFAULT '2',
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer NOT NULL,
  	"caption" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "projects" ADD COLUMN "project_type" varchar;
  ALTER TABLE "projects" ADD COLUMN "timeline" varchar;
  ALTER TABLE "projects_team" ADD CONSTRAINT "projects_team_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_tools" ADD CONSTRAINT "projects_tools_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_what_i_did" ADD CONSTRAINT "projects_what_i_did_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_text_section" ADD CONSTRAINT "projects_blocks_text_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_stat_row_stats" ADD CONSTRAINT "projects_blocks_stat_row_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_stat_row"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_stat_row" ADD CONSTRAINT "projects_blocks_stat_row_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_image_grid_items" ADD CONSTRAINT "projects_blocks_image_grid_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_image_grid_items" ADD CONSTRAINT "projects_blocks_image_grid_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_image_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_image_grid" ADD CONSTRAINT "projects_blocks_image_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_image" ADD CONSTRAINT "projects_blocks_image_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_image" ADD CONSTRAINT "projects_blocks_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "projects_team_order_idx" ON "projects_team" USING btree ("_order");
  CREATE INDEX "projects_team_parent_id_idx" ON "projects_team" USING btree ("_parent_id");
  CREATE INDEX "projects_tools_order_idx" ON "projects_tools" USING btree ("_order");
  CREATE INDEX "projects_tools_parent_id_idx" ON "projects_tools" USING btree ("_parent_id");
  CREATE INDEX "projects_what_i_did_order_idx" ON "projects_what_i_did" USING btree ("_order");
  CREATE INDEX "projects_what_i_did_parent_id_idx" ON "projects_what_i_did" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_text_section_order_idx" ON "projects_blocks_text_section" USING btree ("_order");
  CREATE INDEX "projects_blocks_text_section_parent_id_idx" ON "projects_blocks_text_section" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_text_section_path_idx" ON "projects_blocks_text_section" USING btree ("_path");
  CREATE INDEX "projects_blocks_stat_row_stats_order_idx" ON "projects_blocks_stat_row_stats" USING btree ("_order");
  CREATE INDEX "projects_blocks_stat_row_stats_parent_id_idx" ON "projects_blocks_stat_row_stats" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_stat_row_order_idx" ON "projects_blocks_stat_row" USING btree ("_order");
  CREATE INDEX "projects_blocks_stat_row_parent_id_idx" ON "projects_blocks_stat_row" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_stat_row_path_idx" ON "projects_blocks_stat_row" USING btree ("_path");
  CREATE INDEX "projects_blocks_image_grid_items_order_idx" ON "projects_blocks_image_grid_items" USING btree ("_order");
  CREATE INDEX "projects_blocks_image_grid_items_parent_id_idx" ON "projects_blocks_image_grid_items" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_image_grid_items_image_idx" ON "projects_blocks_image_grid_items" USING btree ("image_id");
  CREATE INDEX "projects_blocks_image_grid_order_idx" ON "projects_blocks_image_grid" USING btree ("_order");
  CREATE INDEX "projects_blocks_image_grid_parent_id_idx" ON "projects_blocks_image_grid" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_image_grid_path_idx" ON "projects_blocks_image_grid" USING btree ("_path");
  CREATE INDEX "projects_blocks_image_order_idx" ON "projects_blocks_image" USING btree ("_order");
  CREATE INDEX "projects_blocks_image_parent_id_idx" ON "projects_blocks_image" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_image_path_idx" ON "projects_blocks_image" USING btree ("_path");
  CREATE INDEX "projects_blocks_image_image_idx" ON "projects_blocks_image" USING btree ("image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "projects_team" CASCADE;
  DROP TABLE "projects_tools" CASCADE;
  DROP TABLE "projects_what_i_did" CASCADE;
  DROP TABLE "projects_blocks_text_section" CASCADE;
  DROP TABLE "projects_blocks_stat_row_stats" CASCADE;
  DROP TABLE "projects_blocks_stat_row" CASCADE;
  DROP TABLE "projects_blocks_image_grid_items" CASCADE;
  DROP TABLE "projects_blocks_image_grid" CASCADE;
  DROP TABLE "projects_blocks_image" CASCADE;
  ALTER TABLE "projects" DROP COLUMN "project_type";
  ALTER TABLE "projects" DROP COLUMN "timeline";
  DROP TYPE "public"."enum_projects_blocks_image_grid_columns";`)
}
