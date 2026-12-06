-- Where paying users came from: platform | placement | name, e.g. "instagram|reel|dsa-roadmap" or "youtube|description|lru-cache".
-- first_touch = the first place a person arrived from (kept forever); last_touch = the latest one before they paid.
-- Apply: cd api && npx wrangler d1 execute yourtechbuddy --remote --file=migrations/0021_attribution.sql
ALTER TABLE users ADD COLUMN first_touch TEXT NOT NULL DEFAULT '';
ALTER TABLE purchases ADD COLUMN first_touch TEXT NOT NULL DEFAULT '';
ALTER TABLE purchases ADD COLUMN last_touch TEXT NOT NULL DEFAULT '';
