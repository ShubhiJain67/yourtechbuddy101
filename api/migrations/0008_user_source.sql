-- Where each person first came from, e.g. "youtube:singleton-design-pattern" (from the tracked links in video descriptions).
ALTER TABLE users ADD COLUMN source TEXT NOT NULL DEFAULT '';
