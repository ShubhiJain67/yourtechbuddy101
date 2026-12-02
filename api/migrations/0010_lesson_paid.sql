-- Which lessons need the course (1 = locked until bought, 0 = free for everyone).
-- Starts out matching the old rule: the first module of each course free, the rest locked.
ALTER TABLE lessons ADD COLUMN paid INTEGER NOT NULL DEFAULT 1;
UPDATE lessons SET paid = 0 WHERE section_id IN (
  SELECT s.id FROM sections s WHERE s.id = (
    SELECT s2.id FROM sections s2 WHERE s2.course_id = s.course_id ORDER BY s2.position, s2.id LIMIT 1));
