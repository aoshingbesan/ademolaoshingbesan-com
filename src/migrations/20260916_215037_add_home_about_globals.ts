import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "home_companies" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"url" varchar
  );
  
  CREATE TABLE "home_marquee_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer NOT NULL
  );
  
  CREATE TABLE "home_testimonials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"quote" varchar NOT NULL,
  	"name" varchar NOT NULL,
  	"role" varchar
  );
  
  CREATE TABLE "home" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"tagline" varchar,
  	"bio_para1" varchar,
  	"marquee_placeholder_count" numeric DEFAULT 4,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "about_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL,
  	"label" varchar NOT NULL
  );
  
  CREATE TABLE "about_photos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer NOT NULL
  );
  
  CREATE TABLE "about_story_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"paragraph" varchar NOT NULL
  );
  
  CREATE TABLE "about_experience" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"role" varchar NOT NULL,
  	"company" varchar NOT NULL,
  	"period" varchar
  );
  
  CREATE TABLE "about_how_i_work" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar
  );
  
  CREATE TABLE "about_skills" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"skill" varchar NOT NULL
  );
  
  CREATE TABLE "about_certifications" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"issuer" varchar,
  	"date" varchar
  );
  
  CREATE TABLE "about" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_bio" varchar,
  	"currently" varchar,
  	"photo_placeholder_count" numeric DEFAULT 6,
  	"closing_paragraph" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "home_companies" ADD CONSTRAINT "home_companies_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_marquee_images" ADD CONSTRAINT "home_marquee_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_marquee_images" ADD CONSTRAINT "home_marquee_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_testimonials" ADD CONSTRAINT "home_testimonials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_stats" ADD CONSTRAINT "about_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_photos" ADD CONSTRAINT "about_photos_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about_photos" ADD CONSTRAINT "about_photos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_story_paragraphs" ADD CONSTRAINT "about_story_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_experience" ADD CONSTRAINT "about_experience_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_how_i_work" ADD CONSTRAINT "about_how_i_work_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_skills" ADD CONSTRAINT "about_skills_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_certifications" ADD CONSTRAINT "about_certifications_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "home_companies_order_idx" ON "home_companies" USING btree ("_order");
  CREATE INDEX "home_companies_parent_id_idx" ON "home_companies" USING btree ("_parent_id");
  CREATE INDEX "home_marquee_images_order_idx" ON "home_marquee_images" USING btree ("_order");
  CREATE INDEX "home_marquee_images_parent_id_idx" ON "home_marquee_images" USING btree ("_parent_id");
  CREATE INDEX "home_marquee_images_image_idx" ON "home_marquee_images" USING btree ("image_id");
  CREATE INDEX "home_testimonials_order_idx" ON "home_testimonials" USING btree ("_order");
  CREATE INDEX "home_testimonials_parent_id_idx" ON "home_testimonials" USING btree ("_parent_id");
  CREATE INDEX "about_stats_order_idx" ON "about_stats" USING btree ("_order");
  CREATE INDEX "about_stats_parent_id_idx" ON "about_stats" USING btree ("_parent_id");
  CREATE INDEX "about_photos_order_idx" ON "about_photos" USING btree ("_order");
  CREATE INDEX "about_photos_parent_id_idx" ON "about_photos" USING btree ("_parent_id");
  CREATE INDEX "about_photos_image_idx" ON "about_photos" USING btree ("image_id");
  CREATE INDEX "about_story_paragraphs_order_idx" ON "about_story_paragraphs" USING btree ("_order");
  CREATE INDEX "about_story_paragraphs_parent_id_idx" ON "about_story_paragraphs" USING btree ("_parent_id");
  CREATE INDEX "about_experience_order_idx" ON "about_experience" USING btree ("_order");
  CREATE INDEX "about_experience_parent_id_idx" ON "about_experience" USING btree ("_parent_id");
  CREATE INDEX "about_how_i_work_order_idx" ON "about_how_i_work" USING btree ("_order");
  CREATE INDEX "about_how_i_work_parent_id_idx" ON "about_how_i_work" USING btree ("_parent_id");
  CREATE INDEX "about_skills_order_idx" ON "about_skills" USING btree ("_order");
  CREATE INDEX "about_skills_parent_id_idx" ON "about_skills" USING btree ("_parent_id");
  CREATE INDEX "about_certifications_order_idx" ON "about_certifications" USING btree ("_order");
  CREATE INDEX "about_certifications_parent_id_idx" ON "about_certifications" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "home_companies" CASCADE;
  DROP TABLE "home_marquee_images" CASCADE;
  DROP TABLE "home_testimonials" CASCADE;
  DROP TABLE "home" CASCADE;
  DROP TABLE "about_stats" CASCADE;
  DROP TABLE "about_photos" CASCADE;
  DROP TABLE "about_story_paragraphs" CASCADE;
  DROP TABLE "about_experience" CASCADE;
  DROP TABLE "about_how_i_work" CASCADE;
  DROP TABLE "about_skills" CASCADE;
  DROP TABLE "about_certifications" CASCADE;
  DROP TABLE "about" CASCADE;`)
}
