import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "chat_questions" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar NOT NULL,
  	"page" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "chat_questions_id" integer;
  CREATE INDEX "chat_questions_updated_at_idx" ON "chat_questions" USING btree ("updated_at");
  CREATE INDEX "chat_questions_created_at_idx" ON "chat_questions" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_chat_questions_fk" FOREIGN KEY ("chat_questions_id") REFERENCES "public"."chat_questions"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_chat_questions_id_idx" ON "payload_locked_documents_rels" USING btree ("chat_questions_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "chat_questions" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "chat_questions" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_chat_questions_fk";
  
  DROP INDEX "payload_locked_documents_rels_chat_questions_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "chat_questions_id";`)
}
