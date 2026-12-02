-- Creator stats: each coupon gets a secret key for its shareable stats page, and visits through a
-- creator's link are counted (one per visitor per code per day, so refreshes don't inflate it).
ALTER TABLE coupons ADD COLUMN share_key TEXT;
CREATE TABLE IF NOT EXISTS coupon_clicks (
  code    TEXT NOT NULL,     -- coupon code, in capitals
  day     TEXT NOT NULL,     -- YYYY-MM-DD in India time
  visitor TEXT NOT NULL,     -- random id kept in the visitor's browser (no personal data)
  at      INTEGER NOT NULL,
  PRIMARY KEY (code, day, visitor)
);
CREATE INDEX IF NOT EXISTS idx_coupon_clicks_code ON coupon_clicks (code, day);
