-- The level a person prepares for (sde1 | sde2 | sde3): mock interviews judge them against that level's bar.
-- Apply: cd api && npx wrangler d1 execute yourtechbuddy --remote --file=migrations/0024_user_level.sql
ALTER TABLE users ADD COLUMN level TEXT NOT NULL DEFAULT '';
