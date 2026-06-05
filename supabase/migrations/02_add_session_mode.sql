-- ============================================================================
-- Add Practice vs Exam Mode
-- ============================================================================
-- This migration adds a mode column to distinguish between:
-- - practice: Shows correct answer + explanation immediately after answering
-- - exam: Shows results only at the end (real exam simulation)
-- ============================================================================

-- Add mode column to exam_sessions
ALTER TABLE public.exam_sessions 
ADD COLUMN IF NOT EXISTS mode TEXT NOT NULL DEFAULT 'exam' CHECK (mode IN ('practice', 'exam'));

-- Add index for better query performance
CREATE INDEX IF NOT EXISTS idx_exam_sessions_mode ON public.exam_sessions(mode);

-- Add comment for documentation
COMMENT ON COLUMN public.exam_sessions.mode IS 'Session mode: practice (shows answers immediately) or exam (shows results at end)';

-- ============================================================================
-- MIGRATION COMPLETE
-- ============================================================================
-- Run this in Supabase SQL Editor after the initial schema
-- This adds the ability to choose between Practice and Exam modes
-- ============================================================================
