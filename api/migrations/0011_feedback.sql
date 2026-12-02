-- Feedback from the /feedback page. Signed-in people are linked to their account; anyone else leaves an email.
CREATE TABLE IF NOT EXISTS feedback (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id     INTEGER,                         -- NULL when sent without signing in
  name        TEXT NOT NULL DEFAULT '',
  email       TEXT NOT NULL DEFAULT '',
  kind        TEXT NOT NULL DEFAULT 'other',   -- bug | idea | content | payment | other
  rating      INTEGER,                         -- 1-5, optional
  message     TEXT NOT NULL,
  page        TEXT NOT NULL DEFAULT '',        -- the page they came from
  device      TEXT NOT NULL DEFAULT '',        -- browser / screen, to reproduce bugs
  ip          TEXT NOT NULL DEFAULT '',        -- only used to stop spam
  status      TEXT NOT NULL DEFAULT 'new',     -- new | done
  admin_note  TEXT NOT NULL DEFAULT '',
  created_at  INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS feedback_created ON feedback (created_at);
