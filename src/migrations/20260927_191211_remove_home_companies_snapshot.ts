import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "home_companies" CASCADE;
  DROP TABLE "home_snapshot" CASCADE;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "home_companies" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"url" varchar
  );
  
  CREATE TABLE "home_snapshot" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"value" varchar NOT NULL
  );
  
  ALTER TABLE "home_companies" ADD CONSTRAINT "home_companies_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_snapshot" ADD CONSTRAINT "home_snapshot_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "home_companies_order_idx" ON "home_companies" USING btree ("_order");
  CREATE INDEX "home_companies_parent_id_idx" ON "home_companies" USING btree ("_parent_id");
  CREATE INDEX "home_snapshot_order_idx" ON "home_snapshot" USING btree ("_order");
  CREATE INDEX "home_snapshot_parent_id_idx" ON "home_snapshot" USING btree ("_parent_id");`)
}
