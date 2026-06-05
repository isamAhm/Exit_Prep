# 🗄️ Supabase SQL Reference - Quick Commands

## Run These in Supabase SQL Editor

### 1. Check Migration Status

```sql
-- List all tables in public schema
SELECT table_name, table_type
FROM information_schema.tables
WHERE table_schema = 'public'
ORDER BY table_name;

-- Check if RLS is enabled on all tables
SELECT 
  schemaname,
  tablename,
  rowsecurity as rls_enabled
FROM pg_tables
WHERE schemaname = 'public'
ORDER BY tablename;

-- Count policies per table
SELECT 
  schemaname,
  tablename,
  COUNT(*) as policy_count
FROM pg_policies
WHERE schemaname = 'public'
GROUP BY schemaname, tablename
ORDER BY tablename;
```

### 2. Check Sample Data

```sql
-- Count records in each table
SELECT 'exams' as table_name, COUNT(*) as count FROM exams
UNION ALL
SELECT 'questions', COUNT(*) FROM questions
UNION ALL
SELECT 'options', COUNT(*) FROM options
UNION ALL
SELECT 'exam_sessions', COUNT(*) FROM exam_sessions
UNION ALL
SELECT 'user_answers', COUNT(*) FROM user_answers
UNION ALL
SELECT 'profiles', COUNT(*) FROM profiles;

-- View all exams
SELECT id, title, subject, year FROM exams ORDER BY created_at;

-- View questions for a specific exam
SELECT q.id, q.text, q.explanation, COUNT(o.id) as option_count
FROM questions q
LEFT JOIN options o ON o.question_id = q.id
WHERE q.exam_id = 'YOUR_EXAM_ID_HERE'
GROUP BY q.id, q.text, q.explanation, q.order_index
ORDER BY q.order_index;
```

### 3. Test RLS Policies

```sql
-- Switch to authenticated user role
SET ROLE authenticated;
SET request.jwt.claims.sub TO 'test-user-uuid';

-- Try to access sessions (should only see own)
SELECT * FROM exam_sessions;

-- Try to access exams (should see all)
SELECT * FROM exams;

-- Reset to default role
RESET ROLE;
```

### 4. Manage Users

```sql
-- List all auth users
SELECT 
  id,
  email,
  created_at,
  last_sign_in_at,
  email_confirmed_at
FROM auth.users
ORDER BY created_at DESC;

-- Check profile creation for users
SELECT 
  u.id,
  u.email,
  p.display_name,
  p.created_at as profile_created
FROM auth.users u
LEFT JOIN public.profiles p ON p.id = u.id
ORDER BY u.created_at DESC;

-- Find users without profiles (should be empty if trigger works)
SELECT u.id, u.email
FROM auth.users u
LEFT JOIN public.profiles p ON p.id = u.id
WHERE p.id IS NULL;
```

### 5. Add New Exam (Example)

```sql
-- Add a new exam
DO $$
DECLARE
  e_id uuid;
  q_id uuid;
BEGIN
  -- Create exam
  INSERT INTO exams (title, subject, year, description)
  VALUES (
    'My Custom Exam',
    'Your Subject',
    2024,
    'Description of your exam'
  )
  RETURNING id INTO e_id;

  -- Add first question
  INSERT INTO questions (exam_id, text, explanation, order_index)
  VALUES (
    e_id,
    'What is the correct answer?',
    'This is the explanation why option A is correct.',
    1
  )
  RETURNING id INTO q_id;

  -- Add options for the question
  INSERT INTO options (question_id, text, is_correct, order_index) VALUES
    (q_id, 'Option A (Correct)', true, 1),
    (q_id, 'Option B', false, 2),
    (q_id, 'Option C', false, 3),
    (q_id, 'Option D', false, 4);

  -- Add second question
  INSERT INTO questions (exam_id, text, explanation, order_index)
  VALUES (
    e_id,
    'Another question?',
    'Explanation for this one.',
    2
  )
  RETURNING id INTO q_id;

  INSERT INTO options (question_id, text, is_correct, order_index) VALUES
    (q_id, 'Option A', false, 1),
    (q_id, 'Option B (Correct)', true, 2),
    (q_id, 'Option C', false, 3),
    (q_id, 'Option D', false, 4);

  RAISE NOTICE 'Exam created with ID: %', e_id;
END $$;
```

### 6. Analytics Queries

```sql
-- Most popular exams (by number of sessions)
SELECT 
  e.title,
  e.subject,
  COUNT(DISTINCT s.id) as total_sessions,
  COUNT(DISTINCT s.user_id) as unique_users,
  ROUND(AVG(CAST(s.score AS DECIMAL) / s.total_questions * 100), 2) as avg_score_percent
FROM exams e
LEFT JOIN exam_sessions s ON s.exam_id = e.id
WHERE s.completed_at IS NOT NULL
GROUP BY e.id, e.title, e.subject
ORDER BY total_sessions DESC;

-- User performance summary
SELECT 
  p.display_name,
  p.email,
  COUNT(DISTINCT s.id) as sessions_completed,
  COUNT(DISTINCT s.exam_id) as unique_exams_taken,
  ROUND(AVG(CAST(s.score AS DECIMAL) / s.total_questions * 100), 2) as avg_score_percent,
  MAX(s.completed_at) as last_completed
FROM profiles p
LEFT JOIN exam_sessions s ON s.user_id = p.id
WHERE s.completed_at IS NOT NULL
GROUP BY p.id, p.display_name, p.email
ORDER BY avg_score_percent DESC;

-- Question difficulty (by correct answer rate)
SELECT 
  e.title as exam,
  q.text as question,
  COUNT(ua.id) as times_answered,
  SUM(CASE WHEN ua.is_correct THEN 1 ELSE 0 END) as correct_count,
  ROUND(
    SUM(CASE WHEN ua.is_correct THEN 1 ELSE 0 END)::DECIMAL / 
    NULLIF(COUNT(ua.id), 0) * 100, 
    2
  ) as correct_rate_percent
FROM questions q
JOIN exams e ON e.id = q.exam_id
LEFT JOIN user_answers ua ON ua.question_id = q.id
GROUP BY e.id, e.title, q.id, q.text
HAVING COUNT(ua.id) > 0
ORDER BY correct_rate_percent ASC;
```

### 7. Cleanup / Maintenance

```sql
-- Delete incomplete sessions older than 7 days
DELETE FROM exam_sessions
WHERE completed_at IS NULL
AND started_at < NOW() - INTERVAL '7 days';

-- Find orphaned user answers (shouldn't exist with FK constraints)
SELECT ua.id, ua.session_id
FROM user_answers ua
LEFT JOIN exam_sessions s ON s.id = ua.session_id
WHERE s.id IS NULL;

-- Vacuum and analyze (maintenance)
VACUUM ANALYZE;
```

### 8. Backup / Export Data

```sql
-- Export all exams with questions and options as JSON
SELECT json_agg(
  json_build_object(
    'exam', e,
    'questions', (
      SELECT json_agg(
        json_build_object(
          'question', q,
          'options', (
            SELECT json_agg(o)
            FROM options o
            WHERE o.question_id = q.id
          )
        )
      )
      FROM questions q
      WHERE q.exam_id = e.id
    )
  )
)
FROM exams e;
```

### 9. Security Checks

```sql
-- List all RLS policies
SELECT 
  schemaname,
  tablename,
  policyname,
  permissive,
  roles,
  cmd,
  qual,
  with_check
FROM pg_policies
WHERE schemaname = 'public'
ORDER BY tablename, policyname;

-- Check grant permissions
SELECT 
  grantee,
  table_schema,
  table_name,
  privilege_type
FROM information_schema.table_privileges
WHERE table_schema = 'public'
ORDER BY table_name, grantee;

-- List all triggers
SELECT 
  trigger_schema,
  trigger_name,
  event_object_table,
  action_timing,
  event_manipulation
FROM information_schema.triggers
WHERE trigger_schema = 'public'
ORDER BY event_object_table, trigger_name;
```

### 10. Performance Monitoring

```sql
-- Check table sizes
SELECT 
  schemaname,
  tablename,
  pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) AS size,
  pg_total_relation_size(schemaname||'.'||tablename) AS size_bytes
FROM pg_tables
WHERE schemaname = 'public'
ORDER BY size_bytes DESC;

-- Check index usage
SELECT 
  schemaname,
  tablename,
  indexname,
  idx_scan as index_scans,
  idx_tup_read as tuples_read,
  idx_tup_fetch as tuples_fetched
FROM pg_stat_user_indexes
WHERE schemaname = 'public'
ORDER BY idx_scan DESC;

-- Find slow queries (requires pg_stat_statements extension)
-- Uncomment to enable:
-- CREATE EXTENSION IF NOT EXISTS pg_stat_statements;
-- 
-- SELECT 
--   query,
--   calls,
--   total_time,
--   mean_time,
--   max_time
-- FROM pg_stat_statements
-- ORDER BY mean_time DESC
-- LIMIT 10;
```

---

## 📝 Common Patterns

### Add a Multi-Question Exam Efficiently

```sql
DO $$
DECLARE
  exam_uuid uuid;
  questions_data jsonb := '[
    {
      "text": "Question 1?",
      "explanation": "Explanation 1",
      "options": [
        {"text": "A", "is_correct": true},
        {"text": "B", "is_correct": false},
        {"text": "C", "is_correct": false},
        {"text": "D", "is_correct": false}
      ]
    },
    {
      "text": "Question 2?",
      "explanation": "Explanation 2",
      "options": [
        {"text": "A", "is_correct": false},
        {"text": "B", "is_correct": true},
        {"text": "C", "is_correct": false},
        {"text": "D", "is_correct": false}
      ]
    }
  ]'::jsonb;
  q jsonb;
  q_id uuid;
  o jsonb;
  idx int;
BEGIN
  -- Create exam
  INSERT INTO exams (title, subject, year, description)
  VALUES ('Exam Title', 'Subject', 2024, 'Description')
  RETURNING id INTO exam_uuid;

  -- Loop through questions
  idx := 1;
  FOR q IN SELECT * FROM jsonb_array_elements(questions_data)
  LOOP
    -- Insert question
    INSERT INTO questions (exam_id, text, explanation, order_index)
    VALUES (
      exam_uuid,
      q->>'text',
      q->>'explanation',
      idx
    )
    RETURNING id INTO q_id;

    -- Insert options
    FOR o IN SELECT * FROM jsonb_array_elements(q->'options')
    LOOP
      INSERT INTO options (question_id, text, is_correct, order_index)
      VALUES (
        q_id,
        o->>'text',
        (o->>'is_correct')::boolean,
        (SELECT COUNT(*) FROM jsonb_array_elements(q->'options'))
      );
    END LOOP;

    idx := idx + 1;
  END LOOP;

  RAISE NOTICE 'Created exam % with % questions', exam_uuid, idx - 1;
END $$;
```

---

## 🔧 Troubleshooting SQL

### RLS Debugging

```sql
-- Check why a query might be blocked by RLS
EXPLAIN (ANALYZE, VERBOSE, BUFFERS)
SELECT * FROM exam_sessions WHERE user_id = 'some-user-id';

-- Temporarily disable RLS (for debugging only!)
ALTER TABLE exam_sessions DISABLE ROW LEVEL SECURITY;
-- Remember to re-enable:
ALTER TABLE exam_sessions ENABLE ROW LEVEL SECURITY;
```

### Foreign Key Issues

```sql
-- Find rows that violate FK constraints
SELECT ua.id, ua.session_id
FROM user_answers ua
WHERE NOT EXISTS (
  SELECT 1 FROM exam_sessions s WHERE s.id = ua.session_id
);
```

---

**💡 Tip**: Save this file for quick reference when working with your Supabase database!
