-- Website notifications for new videos (no emails).
-- notifications: what the bell lists and what a browser pop-up shows.
CREATE TABLE IF NOT EXISTS notifications (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  body TEXT NOT NULL DEFAULT '',
  url TEXT NOT NULL DEFAULT '/',
  image TEXT NOT NULL DEFAULT '',
  created_at INTEGER NOT NULL,
  sent INTEGER NOT NULL DEFAULT 0,      -- pop-ups delivered
  failed INTEGER NOT NULL DEFAULT 0     -- devices that had turned notifications off (removed)
);
-- one row per browser that turned on pop-ups; user_id is set when they were signed in
CREATE TABLE IF NOT EXISTS push_subs (
  endpoint TEXT PRIMARY KEY,
  user_id INTEGER,
  created_at INTEGER NOT NULL,
  last_ok INTEGER
);
CREATE INDEX IF NOT EXISTS idx_push_subs_created ON push_subs (created_at);
