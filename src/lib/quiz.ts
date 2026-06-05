import { supabase } from "@/integrations/supabase/client";

export interface Exam {
  id: string;
  title: string;
  subject: string;
  year: number | null;
  description: string | null;
  created_at: string;
}

export interface Option {
  id: string;
  question_id: string;
  text: string;
  is_correct: boolean;
  order_index: number;
}

export interface Question {
  id: string;
  exam_id: string;
  text: string;
  explanation: string | null;
  order_index: number;
  options: Option[];
}

export interface ExamSession {
  id: string;
  user_id: string;
  exam_id: string;
  score: number | null;
  total_questions: number;
  started_at: string;
  completed_at: string | null;
}

export async function fetchExams(): Promise<Exam[]> {
  const { data, error } = await supabase
    .from("exams")
    .select("*")
    .order("created_at", { ascending: true });
  if (error) throw error;
  return data ?? [];
}

export async function fetchExam(examId: string): Promise<Exam | null> {
  const { data, error } = await supabase.from("exams").select("*").eq("id", examId).maybeSingle();
  if (error) throw error;
  return data;
}

export async function fetchQuestionCount(examId: string): Promise<number> {
  const { count, error } = await supabase
    .from("questions")
    .select("*", { count: "exact", head: true })
    .eq("exam_id", examId);
  if (error) throw error;
  return count ?? 0;
}

export async function fetchQuestionsWithOptions(examId: string): Promise<Question[]> {
  const { data, error } = await supabase
    .from("questions")
    .select("*, options(*)")
    .eq("exam_id", examId)
    .order("order_index", { ascending: true });
  if (error) throw error;
  return (data ?? []).map((q) => ({
    ...q,
    options: (q.options ?? []).sort((a, b) => a.order_index - b.order_index),
  })) as Question[];
}

export async function fetchSession(sessionId: string): Promise<ExamSession | null> {
  const { data, error } = await supabase
    .from("exam_sessions")
    .select("*")
    .eq("id", sessionId)
    .maybeSingle();
  if (error) throw error;
  return data;
}

export async function fetchUserSessions(userId: string): Promise<(ExamSession & { exam: Exam | null })[]> {
  const { data, error } = await supabase
    .from("exam_sessions")
    .select("*, exam:exams(*)")
    .eq("user_id", userId)
    .order("started_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as (ExamSession & { exam: Exam | null })[];
}
