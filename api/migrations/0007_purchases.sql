-- Course purchases through Razorpay. A row is created with the order and marked paid once the
-- payment signature (or Razorpay's webhook) confirms it. Access runs until expires_at.
CREATE TABLE IF NOT EXISTS purchases (
  id                  INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id             INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  course_slug         TEXT NOT NULL,
  amount              INTEGER NOT NULL,              -- in paise (₹199 = 19900)
  currency            TEXT NOT NULL DEFAULT 'INR',
  razorpay_order_id   TEXT NOT NULL UNIQUE,
  razorpay_payment_id TEXT,
  status              TEXT NOT NULL DEFAULT 'created', -- created | paid
  created_at          INTEGER NOT NULL,
  paid_at             INTEGER,
  expires_at          INTEGER
);
CREATE INDEX IF NOT EXISTS idx_purchases_user ON purchases(user_id, status, expires_at);
