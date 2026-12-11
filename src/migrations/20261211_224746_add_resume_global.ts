import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_resume_experience_lane" AS ENUM('design', 'engineering', 'both');
  CREATE TYPE "public"."enum_resume_projects_lane" AS ENUM('design', 'engineering', 'both');
  CREATE TYPE "public"."enum_resume_leadership_lane" AS ENUM('design', 'engineering', 'both');
  CREATE TYPE "public"."enum_resume_community_lane" AS ENUM('design', 'engineering', 'both');
  CREATE TABLE "resume_education_course_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "resume_education" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"institution" varchar NOT NULL,
  	"degree" varchar NOT NULL,
  	"period" varchar,
  	"honours" varchar
  );
  
  CREATE TABLE "resume_experience_highlights" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "resume_experience" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"role" varchar NOT NULL,
  	"organisation" varchar NOT NULL,
  	"location" varchar,
  	"period" varchar,
  	"blurb" varchar,
  	"lane" "enum_resume_experience_lane"
  );
  
  CREATE TABLE "resume_projects" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"subtitle" varchar,
  	"description" varchar,
  	"link_label" varchar DEFAULT 'Case study',
  	"link" varchar,
  	"lane" "enum_resume_projects_lane"
  );
  
  CREATE TABLE "resume_leadership_highlights" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "resume_leadership" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"role" varchar NOT NULL,
  	"organisation" varchar NOT NULL,
  	"location" varchar,
  	"period" varchar,
  	"blurb" varchar,
  	"lane" "enum_resume_leadership_lane"
  );
  
  CREATE TABLE "resume_community_highlights" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "resume_community" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"role" varchar NOT NULL,
  	"organisation" varchar NOT NULL,
  	"location" varchar,
  	"period" varchar,
  	"blurb" varchar,
  	"lane" "enum_resume_community_lane"
  );
  
  CREATE TABLE "resume_awards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "resume_certifications" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"issuer" varchar,
  	"date" varchar
  );
  
  CREATE TABLE "resume" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar DEFAULT 'Product Designer & Design Engineer',
  	"summary" varchar,
  	"additional_leadership" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "resume_education_course_groups" ADD CONSTRAINT "resume_education_course_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."resume_education"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "resume_education" ADD CONSTRAINT "resume_education_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."resume"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "resume_experience_highlights" ADD CONSTRAINT "resume_experience_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."resume_experience"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "resume_experience" ADD CONSTRAINT "resume_experience_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."resume"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "resume_projects" ADD CONSTRAINT "resume_projects_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."resume"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "resume_leadership_highlights" ADD CONSTRAINT "resume_leadership_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."resume_leadership"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "resume_leadership" ADD CONSTRAINT "resume_leadership_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."resume"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "resume_community_highlights" ADD CONSTRAINT "resume_community_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."resume_community"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "resume_community" ADD CONSTRAINT "resume_community_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."resume"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "resume_awards" ADD CONSTRAINT "resume_awards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."resume"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "resume_certifications" ADD CONSTRAINT "resume_certifications_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."resume"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "resume_education_course_groups_order_idx" ON "resume_education_course_groups" USING btree ("_order");
  CREATE INDEX "resume_education_course_groups_parent_id_idx" ON "resume_education_course_groups" USING btree ("_parent_id");
  CREATE INDEX "resume_education_order_idx" ON "resume_education" USING btree ("_order");
  CREATE INDEX "resume_education_parent_id_idx" ON "resume_education" USING btree ("_parent_id");
  CREATE INDEX "resume_experience_highlights_order_idx" ON "resume_experience_highlights" USING btree ("_order");
  CREATE INDEX "resume_experience_highlights_parent_id_idx" ON "resume_experience_highlights" USING btree ("_parent_id");
  CREATE INDEX "resume_experience_order_idx" ON "resume_experience" USING btree ("_order");
  CREATE INDEX "resume_experience_parent_id_idx" ON "resume_experience" USING btree ("_parent_id");
  CREATE INDEX "resume_projects_order_idx" ON "resume_projects" USING btree ("_order");
  CREATE INDEX "resume_projects_parent_id_idx" ON "resume_projects" USING btree ("_parent_id");
  CREATE INDEX "resume_leadership_highlights_order_idx" ON "resume_leadership_highlights" USING btree ("_order");
  CREATE INDEX "resume_leadership_highlights_parent_id_idx" ON "resume_leadership_highlights" USING btree ("_parent_id");
  CREATE INDEX "resume_leadership_order_idx" ON "resume_leadership" USING btree ("_order");
  CREATE INDEX "resume_leadership_parent_id_idx" ON "resume_leadership" USING btree ("_parent_id");
  CREATE INDEX "resume_community_highlights_order_idx" ON "resume_community_highlights" USING btree ("_order");
  CREATE INDEX "resume_community_highlights_parent_id_idx" ON "resume_community_highlights" USING btree ("_parent_id");
  CREATE INDEX "resume_community_order_idx" ON "resume_community" USING btree ("_order");
  CREATE INDEX "resume_community_parent_id_idx" ON "resume_community" USING btree ("_parent_id");
  CREATE INDEX "resume_awards_order_idx" ON "resume_awards" USING btree ("_order");
  CREATE INDEX "resume_awards_parent_id_idx" ON "resume_awards" USING btree ("_parent_id");
  CREATE INDEX "resume_certifications_order_idx" ON "resume_certifications" USING btree ("_order");
  CREATE INDEX "resume_certifications_parent_id_idx" ON "resume_certifications" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "resume_education_course_groups" CASCADE;
  DROP TABLE "resume_education" CASCADE;
  DROP TABLE "resume_experience_highlights" CASCADE;
  DROP TABLE "resume_experience" CASCADE;
  DROP TABLE "resume_projects" CASCADE;
  DROP TABLE "resume_leadership_highlights" CASCADE;
  DROP TABLE "resume_leadership" CASCADE;
  DROP TABLE "resume_community_highlights" CASCADE;
  DROP TABLE "resume_community" CASCADE;
  DROP TABLE "resume_awards" CASCADE;
  DROP TABLE "resume_certifications" CASCADE;
  DROP TABLE "resume" CASCADE;
  DROP TYPE "public"."enum_resume_experience_lane";
  DROP TYPE "public"."enum_resume_projects_lane";
  DROP TYPE "public"."enum_resume_leadership_lane";
  DROP TYPE "public"."enum_resume_community_lane";`)
}
