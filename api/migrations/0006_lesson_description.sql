-- The YouTube description for each video, written in the content planner before recording.
ALTER TABLE lessons ADD COLUMN description TEXT NOT NULL DEFAULT '';
