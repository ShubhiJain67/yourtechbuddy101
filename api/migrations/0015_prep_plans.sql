-- Prep planner (Premium): one plan per person. The intake answers, the scheduled tasks and which are done.
CREATE TABLE IF NOT EXISTS prep_plans (
  user_id     INTEGER PRIMARY KEY,
  intake      TEXT NOT NULL,                   -- JSON: target, dates, hours, rounds, levels, gaps
  plan        TEXT NOT NULL,                   -- JSON: { summary, focus, tasks: [{ k, id, title, track, kind, href, min, links, date }], unscheduled, ai }
  done        TEXT NOT NULL DEFAULT '[]',      -- JSON array of task keys
  created_at  INTEGER NOT NULL,
  updated_at  INTEGER NOT NULL
);
