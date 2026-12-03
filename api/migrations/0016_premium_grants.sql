-- Premium given by the site owner to specific people (by Google email), with an end date.
-- Works before they sign up: access starts the first time they sign in with that email.
CREATE TABLE IF NOT EXISTS premium_grants (
  email       TEXT PRIMARY KEY,                -- lower-case Google email
  expires_at  INTEGER NOT NULL,
  note        TEXT NOT NULL DEFAULT '',        -- why: "Reviewer", "Friend", "Creator: Rahul"
  created_at  INTEGER NOT NULL,
  updated_at  INTEGER NOT NULL
);
