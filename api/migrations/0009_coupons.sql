-- Coupon codes (e.g. for influencers). A purchase stores the code and the discount it got,
-- so changing or switching off a coupon later never changes past purchases.
CREATE TABLE IF NOT EXISTS coupons (
  code        TEXT PRIMARY KEY,               -- stored in capitals, e.g. RAHUL20
  percent_off INTEGER NOT NULL DEFAULT 0,     -- 1-100; or use amount_off
  amount_off  INTEGER NOT NULL DEFAULT 0,     -- in paise (₹50 = 5000)
  max_uses    INTEGER,                        -- NULL = unlimited
  used_count  INTEGER NOT NULL DEFAULT 0,     -- paid purchases only
  expires_at  INTEGER,                        -- NULL = never
  course_slug TEXT,                           -- NULL = any course
  note        TEXT NOT NULL DEFAULT '',       -- who it's for
  active      INTEGER NOT NULL DEFAULT 1,
  created_at  INTEGER NOT NULL
);
ALTER TABLE purchases ADD COLUMN coupon_code TEXT;
ALTER TABLE purchases ADD COLUMN discount INTEGER NOT NULL DEFAULT 0;  -- paise taken off
