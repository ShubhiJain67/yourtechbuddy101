-- Learner progress saved to the account so it follows them across devices:
-- topics read (DSA, LLD, HLD), solved problems, quiz ratings, company checklist ticks, learning paths.
CREATE TABLE IF NOT EXISTS user_state (
  user_id INTEGER PRIMARY KEY,
  data TEXT NOT NULL DEFAULT '{}',
  updated_at INTEGER NOT NULL
);
