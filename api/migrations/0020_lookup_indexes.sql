-- Indexes for lookups that currently scan whole tables. Safe to re-run; adds no columns and changes no data.
-- Apply: cd api && npx wrangler d1 execute yourtechbuddy --remote --file=migrations/0020_lookup_indexes.sql
CREATE INDEX IF NOT EXISTS idx_purchases_coupon ON purchases(coupon_code, status);   -- coupon revenue, creator stats
CREATE INDEX IF NOT EXISTS idx_users_source ON users(source);                         -- creator sign-up counts
CREATE INDEX IF NOT EXISTS idx_purchases_status ON purchases(status, created_at);     -- "started buying but didn't pay"
