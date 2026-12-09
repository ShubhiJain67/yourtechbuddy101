-- Saved dry-run traces: the same code + input gives the same trace, so repeats open instantly.
-- Apply: cd api && npx wrangler d1 execute yourtechbuddy --remote --file=migrations/0023_dryrun_cache.sql
CREATE TABLE IF NOT EXISTS dryrun_cache (
  hash TEXT PRIMARY KEY,
  body TEXT NOT NULL,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS dryrun_cache_created ON dryrun_cache (created_at);
