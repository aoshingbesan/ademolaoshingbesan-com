import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "home_hero_skills" CASCADE;
  ALTER TABLE "home" DROP COLUMN "tagline";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "home_hero_skills" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"skill" varchar NOT NULL
  );
  
  ALTER TABLE "home" ADD COLUMN "tagline" varchar;
  ALTER TABLE "home_hero_skills" ADD CONSTRAINT "home_hero_skills_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "home_hero_skills_order_idx" ON "home_hero_skills" USING btree ("_order");
  CREATE INDEX "home_hero_skills_parent_id_idx" ON "home_hero_skills" USING btree ("_parent_id");`)
}
