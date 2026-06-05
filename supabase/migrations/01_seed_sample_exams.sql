-- ============================================================================
-- QUIZLY - Sample Exam Data (Optional)
-- ============================================================================
-- This migration adds sample exam data for testing
-- Run this AFTER 00_complete_schema.sql
-- ============================================================================

DO $$
DECLARE 
  e_id uuid; 
  q_id uuid;
BEGIN
  -- ============================================================================
  -- EXAM 1: Software Engineering
  -- ============================================================================
  INSERT INTO public.exams(title, subject, year, description)
  VALUES (
    'Software Engineering Exit Exam', 
    'Software Engineering', 
    2023,
    'Core concepts in software process models, design, and testing.'
  )
  RETURNING id INTO e_id;

  -- Question 1
  INSERT INTO public.questions(exam_id, text, explanation, order_index)
  VALUES (
    e_id, 
    'Which software development model is best suited for projects with well-defined, stable requirements?',
    'The Waterfall model works best when requirements are clear and unlikely to change.', 
    1
  ) 
  RETURNING id INTO q_id;
  
  INSERT INTO public.options(question_id, text, is_correct, order_index) VALUES
    (q_id, 'Waterfall', true, 1),
    (q_id, 'Agile', false, 2),
    (q_id, 'Spiral', false, 3),
    (q_id, 'RAD', false, 4);

  -- Question 2
  INSERT INTO public.questions(exam_id, text, explanation, order_index)
  VALUES (
    e_id, 
    'What does the acronym "DRY" stand for in software design?',
    'DRY (Don''t Repeat Yourself) promotes reducing duplication of logic.', 
    2
  ) 
  RETURNING id INTO q_id;
  
  INSERT INTO public.options(question_id, text, is_correct, order_index) VALUES
    (q_id, 'Do Repeat Yourself', false, 1),
    (q_id, 'Don''t Repeat Yourself', true, 2),
    (q_id, 'Data Reduction Yield', false, 3),
    (q_id, 'Dynamic Resource Yielding', false, 4);

  -- Question 3
  INSERT INTO public.questions(exam_id, text, explanation, order_index)
  VALUES (
    e_id, 
    'Which testing level verifies that individual components work in isolation?',
    'Unit testing focuses on the smallest testable parts of an application.', 
    3
  ) 
  RETURNING id INTO q_id;
  
  INSERT INTO public.options(question_id, text, is_correct, order_index) VALUES
    (q_id, 'Integration testing', false, 1),
    (q_id, 'System testing', false, 2),
    (q_id, 'Unit testing', true, 3),
    (q_id, 'Acceptance testing', false, 4);

  -- Question 4
  INSERT INTO public.questions(exam_id, text, explanation, order_index)
  VALUES (
    e_id, 
    'In Agile, what is the typical length of a sprint?',
    'Sprints are time-boxed iterations, most commonly 1–4 weeks.', 
    4
  ) 
  RETURNING id INTO q_id;
  
  INSERT INTO public.options(question_id, text, is_correct, order_index) VALUES
    (q_id, '1–4 weeks', true, 1),
    (q_id, '1 day', false, 2),
    (q_id, '3–6 months', false, 3),
    (q_id, '1 year', false, 4);

  -- Question 5
  INSERT INTO public.questions(exam_id, text, explanation, order_index)
  VALUES (
    e_id, 
    'Which UML diagram best represents the dynamic behavior of objects over time?',
    'Sequence diagrams show how objects interact in a particular sequence.', 
    5
  ) 
  RETURNING id INTO q_id;
  
  INSERT INTO public.options(question_id, text, is_correct, order_index) VALUES
    (q_id, 'Class diagram', false, 1),
    (q_id, 'Sequence diagram', true, 2),
    (q_id, 'Component diagram', false, 3),
    (q_id, 'Deployment diagram', false, 4);

  -- ============================================================================
  -- EXAM 2: Database Systems
  -- ============================================================================
  INSERT INTO public.exams(title, subject, year, description)
  VALUES (
    'Database Systems Exit Exam', 
    'Database Systems', 
    2023,
    'Relational modeling, normalization, SQL, and transactions.'
  )
  RETURNING id INTO e_id;

  -- Question 1
  INSERT INTO public.questions(exam_id, text, explanation, order_index)
  VALUES (
    e_id, 
    'Which normal form eliminates transitive dependencies?',
    'Third Normal Form (3NF) removes transitive dependencies on the primary key.', 
    1
  ) 
  RETURNING id INTO q_id;
  
  INSERT INTO public.options(question_id, text, is_correct, order_index) VALUES
    (q_id, '1NF', false, 1),
    (q_id, '2NF', false, 2),
    (q_id, '3NF', true, 3),
    (q_id, 'BCNF', false, 4);

  -- Question 2
  INSERT INTO public.questions(exam_id, text, explanation, order_index)
  VALUES (
    e_id, 
    'What does the ACID property "Isolation" guarantee?',
    'Isolation ensures concurrent transactions do not interfere with each other.', 
    2
  ) 
  RETURNING id INTO q_id;
  
  INSERT INTO public.options(question_id, text, is_correct, order_index) VALUES
    (q_id, 'Data is permanently saved', false, 1),
    (q_id, 'Concurrent transactions do not interfere', true, 2),
    (q_id, 'All operations succeed or none do', false, 3),
    (q_id, 'Data follows all constraints', false, 4);

  -- Question 3
  INSERT INTO public.questions(exam_id, text, explanation, order_index)
  VALUES (
    e_id, 
    'Which SQL clause is used to filter groups produced by GROUP BY?',
    'HAVING filters aggregated groups, whereas WHERE filters individual rows.', 
    3
  ) 
  RETURNING id INTO q_id;
  
  INSERT INTO public.options(question_id, text, is_correct, order_index) VALUES
    (q_id, 'WHERE', false, 1),
    (q_id, 'HAVING', true, 2),
    (q_id, 'FILTER', false, 3),
    (q_id, 'GROUP', false, 4);

  -- Question 4
  INSERT INTO public.questions(exam_id, text, explanation, order_index)
  VALUES (
    e_id, 
    'A primary key constraint guarantees that values are:',
    'Primary keys must be unique and not null.', 
    4
  ) 
  RETURNING id INTO q_id;
  
  INSERT INTO public.options(question_id, text, is_correct, order_index) VALUES
    (q_id, 'Unique and not null', true, 1),
    (q_id, 'Nullable', false, 2),
    (q_id, 'Always integers', false, 3),
    (q_id, 'Foreign references', false, 4);

  -- ============================================================================
  -- EXAM 3: Operating Systems
  -- ============================================================================
  INSERT INTO public.exams(title, subject, year, description)
  VALUES (
    'Operating Systems Exit Exam', 
    'Operating Systems', 
    2022,
    'Processes, scheduling, memory management, and concurrency.'
  )
  RETURNING id INTO e_id;

  -- Question 1
  INSERT INTO public.questions(exam_id, text, explanation, order_index)
  VALUES (
    e_id, 
    'Which scheduling algorithm can cause starvation of long processes?',
    'Priority scheduling can starve low-priority (often long) processes indefinitely.', 
    1
  ) 
  RETURNING id INTO q_id;
  
  INSERT INTO public.options(question_id, text, is_correct, order_index) VALUES
    (q_id, 'Round Robin', false, 1),
    (q_id, 'Priority scheduling', true, 2),
    (q_id, 'FCFS', false, 3),
    (q_id, 'Multilevel feedback', false, 4);

  -- Question 2
  INSERT INTO public.questions(exam_id, text, explanation, order_index)
  VALUES (
    e_id, 
    'A deadlock requires all of the following conditions EXCEPT:',
    'Preemption being allowed actually prevents deadlock; the four conditions include no preemption.', 
    2
  ) 
  RETURNING id INTO q_id;
  
  INSERT INTO public.options(question_id, text, is_correct, order_index) VALUES
    (q_id, 'Mutual exclusion', false, 1),
    (q_id, 'Hold and wait', false, 2),
    (q_id, 'Preemption allowed', true, 3),
    (q_id, 'Circular wait', false, 4);

  -- Question 3
  INSERT INTO public.questions(exam_id, text, explanation, order_index)
  VALUES (
    e_id, 
    'Virtual memory is primarily implemented using which technique?',
    'Paging maps virtual addresses to physical frames, enabling virtual memory.', 
    3
  ) 
  RETURNING id INTO q_id;
  
  INSERT INTO public.options(question_id, text, is_correct, order_index) VALUES
    (q_id, 'Paging', true, 1),
    (q_id, 'Caching', false, 2),
    (q_id, 'Spooling', false, 3),
    (q_id, 'Polling', false, 4);

  -- Question 4
  INSERT INTO public.questions(exam_id, text, explanation, order_index)
  VALUES (
    e_id, 
    'A semaphore is mainly used to solve problems of:',
    'Semaphores coordinate access to shared resources, solving synchronization problems.', 
    4
  ) 
  RETURNING id INTO q_id;
  
  INSERT INTO public.options(question_id, text, is_correct, order_index) VALUES
    (q_id, 'Synchronization', true, 1),
    (q_id, 'Compilation', false, 2),
    (q_id, 'Disk formatting', false, 3),
    (q_id, 'Encryption', false, 4);

END $$;

-- ============================================================================
-- SAMPLE DATA LOADED
-- ============================================================================
-- Added 3 exams with 13 total questions for testing
-- ============================================================================
