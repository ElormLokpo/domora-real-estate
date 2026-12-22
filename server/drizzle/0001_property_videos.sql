ALTER TABLE "properties" ADD COLUMN IF NOT EXISTS "videos" text[] NOT NULL DEFAULT '{}';
