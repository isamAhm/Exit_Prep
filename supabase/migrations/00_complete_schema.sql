-- ============================================================================
-- QUIZLY - Complete Database Schema Migration
-- Self-hosted Supabase Migration
-- ============================================================================
-- This migration creates all tables, indexes, RLS policies, and triggers
-- for the Quizly quiz/study application.
--
-- Tables: profiles, exams, questions, options, exam_sessions, user_answers
-- Features: Row Level Security, auto-profile creation, updated_at triggers
-- ============================================================================

-- ============================================================================
-- 1. PROFILES TABLE
-- ============================================================================
-- Stores user profile information linked to auth.users
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID NOT NULL PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Grants
GRANT SELECT, INSERT, UPDATE, DELETE ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;

-- Enable RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Profiles are viewable by everyone"
  ON public.profiles FOR SELECT USING (true);

CREATE POLICY "Users can insert their own profile"
  ON public.profiles FOR INSERT TO authenticated WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON public.profiles FOR UPDATE TO authenticated USING (auth.uid() = id);

-- ============================================================================
-- 2. AUTO-CREATE PROFILE TRIGGER
-- ============================================================================
-- Automatically creates a profile when a new user signs up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, display_name)
  VALUES (
    NEW.id, 
    COALESCE(NEW.raw_user_meta_data ->> 'display_name', split_part(NEW.email, '@', 1))
  );
  RETURN NEW;
END;
$$;

-- Revoke public execute to prevent abuse
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;

-- Create trigger
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================================================
-- 3. UPDATED_AT HELPER FUNCTION
-- ============================================================================
-- Automatically updates the updated_at timestamp on row updates
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- Revoke public execute
REVOKE EXECUTE ON FUNCTION public.set_updated_at() FROM PUBLIC, anon, authenticated;

-- Trigger for profiles table
DROP TRIGGER IF EXISTS profiles_set_updated_at ON public.profiles;
CREATE TRIGGER profiles_set_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ============================================================================
-- 4. EXAMS TABLE
-- ============================================================================
-- Stores exam/quiz information (publicly readable)
CREATE TABLE IF NOT EXISTS public.exams (
  id UUID NOT NULL PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  subject TEXT NOT NULL,
  year INT,
  description TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Grants
GRANT SELECT ON public.exams TO anon, authenticated;
GRANT ALL ON public.exams TO service_role;

-- Enable RLS
ALTER TABLE public.exams ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Exams are viewable by everyone"
  ON public.exams FOR SELECT USING (true);

-- ============================================================================
-- 5. QUESTIONS TABLE
-- ============================================================================
-- Stores questions belonging to exams
CREATE TABLE IF NOT EXISTS public.questions (
  id UUID NOT NULL PRIMARY KEY DEFAULT gen_random_uuid(),
  exam_id UUID NOT NULL REFERENCES public.exams(id) ON DELETE CASCADE,
  text TEXT NOT NULL,
  explanation TEXT,
  order_index INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Grants
GRANT SELECT ON public.questions TO anon, authenticated;
GRANT ALL ON public.questions TO service_role;

-- Enable RLS
ALTER TABLE public.questions ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Questions are viewable by everyone"
  ON public.questions FOR SELECT USING (true);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_questions_exam_id ON public.questions(exam_id);

-- ============================================================================
-- 6. OPTIONS TABLE
-- ============================================================================
-- Stores multiple choice options for questions
CREATE TABLE IF NOT EXISTS public.options (
  id UUID NOT NULL PRIMARY KEY DEFAULT gen_random_uuid(),
  question_id UUID NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
  text TEXT NOT NULL,
  is_correct BOOLEAN NOT NULL DEFAULT false,
  order_index INT NOT NULL DEFAULT 0
);

-- Grants
GRANT SELECT ON public.options TO anon, authenticated;
GRANT ALL ON public.options TO service_role;

-- Enable RLS
ALTER TABLE public.options ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Options are viewable by everyone"
  ON public.options FOR SELECT USING (true);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_options_question_id ON public.options(question_id);

-- ============================================================================
-- 7. EXAM SESSIONS TABLE
-- ============================================================================
-- Stores user exam attempts/sessions
CREATE TABLE IF NOT EXISTS public.exam_sessions (
  id UUID NOT NULL PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  exam_id UUID NOT NULL REFERENCES public.exams(id) ON DELETE CASCADE,
  score INT,
  total_questions INT NOT NULL,
  started_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  completed_at TIMESTAMPTZ
);

-- Grants
GRANT SELECT, INSERT, UPDATE, DELETE ON public.exam_sessions TO authenticated;
GRANT ALL ON public.exam_sessions TO service_role;

-- Enable RLS
ALTER TABLE public.exam_sessions ENABLE ROW LEVEL SECURITY;

-- RLS Policies (users can only access their own sessions)
CREATE POLICY "Users can view their own sessions"
  ON public.exam_sessions FOR SELECT TO authenticated 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own sessions"
  ON public.exam_sessions FOR INSERT TO authenticated 
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own sessions"
  ON public.exam_sessions FOR UPDATE TO authenticated 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own sessions"
  ON public.exam_sessions FOR DELETE TO authenticated 
  USING (auth.uid() = user_id);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_exam_sessions_user_id ON public.exam_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_exam_sessions_exam_id ON public.exam_sessions(exam_id);

-- ============================================================================
-- 8. USER ANSWERS TABLE
-- ============================================================================
-- Stores individual question answers within a session
CREATE TABLE IF NOT EXISTS public.user_answers (
  id UUID NOT NULL PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID NOT NULL REFERENCES public.exam_sessions(id) ON DELETE CASCADE,
  question_id UUID NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
  selected_option_id UUID REFERENCES public.options(id) ON DELETE SET NULL,
  is_correct BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Grants
GRANT SELECT, INSERT, UPDATE, DELETE ON public.user_answers TO authenticated;
GRANT ALL ON public.user_answers TO service_role;

-- Enable RLS
ALTER TABLE public.user_answers ENABLE ROW LEVEL SECURITY;

-- RLS Policies (users can only access answers from their own sessions)
CREATE POLICY "Users can view answers from their sessions"
  ON public.user_answers FOR SELECT TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.exam_sessions s 
      WHERE s.id = session_id AND s.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can insert answers to their sessions"
  ON public.user_answers FOR INSERT TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.exam_sessions s 
      WHERE s.id = session_id AND s.user_id = auth.uid()
    )
  );

-- Indexes
CREATE INDEX IF NOT EXISTS idx_user_answers_session_id ON public.user_answers(session_id);
CREATE INDEX IF NOT EXISTS idx_user_answers_question_id ON public.user_answers(question_id);

-- ============================================================================
-- MIGRATION COMPLETE
-- ============================================================================
-- All tables created with:
-- ✓ Proper foreign key relationships
-- ✓ Row Level Security (RLS) enabled
-- ✓ Appropriate RLS policies for data access control
-- ✓ Indexes on foreign keys for performance
-- ✓ Auto-profile creation trigger
-- ✓ Timestamp management
-- ============================================================================
