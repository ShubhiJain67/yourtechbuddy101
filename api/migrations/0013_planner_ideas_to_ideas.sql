-- The content planner page is gone. Copy every course video still at the "idea" stage onto the Ideas board
-- (category "course"), with its course and section in the notes. The lessons themselves are not changed.
INSERT INTO ideas (title, notes, category, status, created_at, updated_at)
SELECT l.title,
       TRIM('Course: ' || c.title || ' › ' || s.title || CASE WHEN l.notes <> '' THEN char(10) || char(10) || l.notes ELSE '' END),
       'course', 'idea', CAST(strftime('%s', 'now') AS INTEGER), CAST(strftime('%s', 'now') AS INTEGER)
FROM lessons l
JOIN courses c ON c.id = l.course_id
JOIN sections s ON s.id = l.section_id
WHERE l.status = 'idea' AND l.youtube = ''
  AND NOT EXISTS (SELECT 1 FROM ideas i WHERE i.category = 'course' AND i.title = l.title)
ORDER BY c.id, s.position, l.position;
