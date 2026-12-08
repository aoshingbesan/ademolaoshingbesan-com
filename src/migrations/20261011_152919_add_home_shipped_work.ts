import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "home_shipped_work" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar,
  	"icon_id" integer
  );
  
  ALTER TABLE "home_shipped_work" ADD CONSTRAINT "home_shipped_work_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_shipped_work" ADD CONSTRAINT "home_shipped_work_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "home_shipped_work_order_idx" ON "home_shipped_work" USING btree ("_order");
  CREATE INDEX "home_shipped_work_parent_id_idx" ON "home_shipped_work" USING btree ("_parent_id");
  CREATE INDEX "home_shipped_work_icon_idx" ON "home_shipped_work" USING btree ("icon_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "home_shipped_work" CASCADE;`)
}
