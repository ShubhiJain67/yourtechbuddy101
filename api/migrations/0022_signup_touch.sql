-- Where a person came from at the moment they created their account (the visit that led to signing up).
-- Apply: cd api && npx wrangler d1 execute yourtechbuddy --remote --file=migrations/0022_signup_touch.sql
ALTER TABLE users ADD COLUMN signup_touch TEXT NOT NULL DEFAULT '';
