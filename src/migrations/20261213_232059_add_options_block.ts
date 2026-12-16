import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "projects_blocks_options_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"description" varchar,
  	"chosen" boolean
  );
  
  CREATE TABLE "projects_blocks_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "projects_blocks_options_options" ADD CONSTRAINT "projects_blocks_options_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_options"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_options" ADD CONSTRAINT "projects_blocks_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "projects_blocks_options_options_order_idx" ON "projects_blocks_options_options" USING btree ("_order");
  CREATE INDEX "projects_blocks_options_options_parent_id_idx" ON "projects_blocks_options_options" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_options_order_idx" ON "projects_blocks_options" USING btree ("_order");
  CREATE INDEX "projects_blocks_options_parent_id_idx" ON "projects_blocks_options" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_options_path_idx" ON "projects_blocks_options" USING btree ("_path");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "projects_blocks_options_options" CASCADE;
  DROP TABLE "projects_blocks_options" CASCADE;`)
}
