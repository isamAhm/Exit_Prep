import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { ArrowLeft, ArrowRight, FileText, Loader2, Play, GraduationCap, BookOpen } from "lucide-react";
import { toast } from "sonner";
import { Navbar } from "@/components/layout/Navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth-context";
import { supabase } from "@/integrations/supabase/client";
import { fetchExam, fetchQuestionCount } from "@/lib/quiz";

export const Route = createFileRoute("/exams/$examId/")({
  component: ExamDetailPage,
});

function ExamDetailPage() {
  const { examId } = Route.useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [starting, setStarting] = useState<'practice' | 'exam' | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ["exam", examId],
    queryFn: async () => ({
      exam: await fetchExam(examId),
      count: await fetchQuestionCount(examId),
    }),
  });

  const startSession = async (mode: 'practice' | 'exam') => {
    if (!user) {
      toast.info("Please sign in to start a session.");
      return navigate({ to: "/login" });
    }
    if (!data?.count) return toast.error("This exam has no questions yet.");
    setStarting(mode);
    const { data: session, error } = await supabase
      .from("exam_sessions")
      .insert({
        user_id: user.id,
        exam_id: examId,
        total_questions: data.count,
        mode: mode
      })
      .select()
      .single();
    setStarting(null);
    if (error || !session) return toast.error(error?.message ?? "Could not start session.");
    navigate({ to: "/exams/$examId/session", params: { examId }, search: { session: session.id } });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <Button variant="ghost" size="sm" asChild className="mb-6">
          <Link to="/exams"><ArrowLeft className="mr-1.5 h-4 w-4" />All exams</Link>
        </Button>

        {isLoading ? (
          <div className="flex justify-center py-20"><Loader2 className="h-7 w-7 animate-spin text-primary" /></div>
        ) : !data?.exam ? (
          <p className="text-muted-foreground">Exam not found.</p>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
            <div className="bg-gradient-hero p-8 text-primary-foreground">
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">{data.exam.subject}</Badge>
                {data.exam.year && <Badge variant="secondary">{data.exam.year}</Badge>}
              </div>
              <h1 className="mt-4 font-display text-3xl font-bold">{data.exam.title}</h1>
            </div>
            <div className="p-8">
              {data.exam.description && <p className="text-muted-foreground">{data.exam.description}</p>}
              <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
                <FileText className="h-4 w-4" />
                {data.count} questions · pick the best answer for each
              </div>

              <div className="mt-8 space-y-4">
                <p className="text-sm font-medium text-foreground">Choose your mode:</p>

                <div className="grid gap-4 sm:grid-cols-2">
                  {/* Practice Mode */}
                  <button
                    onClick={() => startSession('practice')}
                    disabled={starting !== null}
                    className="group relative overflow-hidden rounded-xl border-2 border-border bg-card p-6 text-left transition-all hover:border-primary hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <BookOpen className="h-6 w-6" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground">Practice Mode</h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                          See answers and explanations immediately after each question
                        </p>
                        {starting === 'practice' && (
                          <div className="mt-2 flex items-center gap-2 text-sm text-primary">
                            <Loader2 className="h-4 w-4 animate-spin" />
                            Starting...
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="mt-4 flex items-center gap-1.5 text-sm font-medium text-primary">
                      <Play className="h-4 w-4" />
                      Start Practice
                    </div>
                  </button>

                  {/* Exam Mode */}
                  <button
                    onClick={() => startSession('exam')}
                    disabled={starting !== null}
                    className="group relative overflow-hidden rounded-xl border-2 border-border bg-card p-6 text-left transition-all hover:border-primary hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-destructive/10 text-destructive">
                        <GraduationCap className="h-6 w-6" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground">Exam Mode</h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                          Real exam simulation - see results only after completing all questions
                        </p>
                        {starting === 'exam' && (
                          <div className="mt-2 flex items-center gap-2 text-sm text-primary">
                            <Loader2 className="h-4 w-4 animate-spin" />
                            Starting...
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="mt-4 flex items-center gap-1.5 text-sm font-medium text-primary">
                      <Play className="h-4 w-4" />
                      Start Exam
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
