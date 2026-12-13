import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "home_marquee_images" CASCADE;
  ALTER TABLE "home" DROP COLUMN "marquee_placeholder_count";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "home_marquee_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer NOT NULL
  );
  
  ALTER TABLE "home" ADD COLUMN "marquee_placeholder_count" numeric DEFAULT 4;
  ALTER TABLE "home_marquee_images" ADD CONSTRAINT "home_marquee_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_marquee_images" ADD CONSTRAINT "home_marquee_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "home_marquee_images_order_idx" ON "home_marquee_images" USING btree ("_order");
  CREATE INDEX "home_marquee_images_parent_id_idx" ON "home_marquee_images" USING btree ("_parent_id");
  CREATE INDEX "home_marquee_images_image_idx" ON "home_marquee_images" USING btree ("image_id");`)
}
