-- "Email me this plan" on the learning paths page: visitors who aren't starting today leave their email
-- and get the week-by-week plan with links. Kept so Shubhi can follow up (see the admin People page).
CREATE TABLE IF NOT EXISTS plan_leads (
  email TEXT NOT NULL,
  path TEXT NOT NULL,            -- 'sde1' (SDE1 → SDE2) or 'intern' (Intern → SDE1)
  ip TEXT,
  created_at INTEGER NOT NULL,
  sent_at INTEGER,               -- null when emailing isn't switched on yet
  PRIMARY KEY (email, path)
);
CREATE INDEX IF NOT EXISTS plan_leads_ip ON plan_leads (ip, created_at);
