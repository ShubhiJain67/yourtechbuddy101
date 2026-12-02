-- DSA practice: each learner's latest judged submission per topic and language
CREATE TABLE IF NOT EXISTS dsa_solutions (
  user_id    INTEGER NOT NULL,
  topic_key  TEXT    NOT NULL,
  lang       TEXT    NOT NULL,            -- 'java' | 'python'
  passed     INTEGER NOT NULL,            -- tests passed in the latest submission
  total      INTEGER NOT NULL,
  checks     TEXT    NOT NULL DEFAULT '[]',  -- [{label, passed, total}] from the latest submission
  code       TEXT    NOT NULL DEFAULT '',
  attempts   INTEGER NOT NULL DEFAULT 0,
  solved_at  INTEGER,                     -- first time every test passed (kept even if a later submission fails)
  updated_at INTEGER NOT NULL,
  PRIMARY KEY (user_id, topic_key, lang)
);
CREATE INDEX IF NOT EXISTS idx_dsa_solutions_user ON dsa_solutions (user_id, updated_at);
