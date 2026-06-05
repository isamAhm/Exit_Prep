import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { CheckCircle2, XCircle, Loader2, RotateCcw, LayoutDashboard } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth-context";
import { supabase } from "@/integrations/supabase/client";
import { fetchSession, fetchQuestionsWithOptions, fetchExam } from "@/lib/quiz";

export const Route = createFileRoute("/results/$sessionId")({
  component: ResultsPage,
});

function ResultsPage() {
  const { sessionId } = Route.useParams();
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) navigate({ to: "/login" });
  }, [user, loading, navigate]);

  const { data, isLoading } = useQuery({
    queryKey: ["results", sessionId],
    queryFn: async () => {
      const session = await fetchSession(sessionId);
      if (!session) return null;
      const [exam, questions, answersRes] = await Promise.all([
        fetchExam(session.exam_id),
        fetchQuestionsWithOptions(session.exam_id),
        supabase.from("user_answers").select("*").eq("session_id", sessionId),
      ]);
      const answerMap = new Map((answersRes.data ?? []).map((a) => [a.question_id, a]));
      return { session, exam, questions, answerMap };
    },
  });

  if (loading || isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="flex justify-center py-24"><Loader2 className="h-7 w-7 animate-spin text-primary" /></div>
      </div>
    );
  }

  if (!data?.session) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <p className="py-24 text-center text-muted-foreground">Results not found.</p>
      </div>
    );
  }

  const { session, exam, questions, answerMap } = data;
  const score = session.score ?? 0;
  const pct = Math.round((score / session.total_questions) * 100);
  const passed = pct >= 50;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
        {/* Score card */}
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
          <div className="bg-gradient-hero p-8 text-center text-primary-foreground">
            <p className="text-sm font-medium text-primary-foreground/80">{exam?.title}</p>
            <div className="mt-3 font-display text-6xl font-extrabold">{pct}%</div>
            <p className="mt-2 text-primary-foreground/90">
              You scored {score} out of {session.total_questions}
            </p>
            <Badge variant="secondary" className="mt-4">{passed ? "Passed 🎉" : "Keep practicing"}</Badge>
          </div>
          <div className="flex flex-wrap gap-3 p-6">
            {exam && (
              <Button asChild>
                <Link to="/exams/$examId" params={{ examId: exam.id }}>
                  <RotateCcw className="mr-1.5 h-4 w-4" />Retake
                </Link>
              </Button>
            )}
            <Button variant="outline" asChild>
              <Link to="/dashboard"><LayoutDashboard className="mr-1.5 h-4 w-4" />Dashboard</Link>
            </Button>
          </div>
        </div>

        {/* Review */}
        <h2 className="mt-10 font-display text-xl font-bold">Review answers</h2>
        <div className="mt-4 space-y-4">
          {questions.map((q, qi) => {
            const ans = answerMap.get(q.id);
            const selectedId = ans?.selected_option_id ?? null;
            const correct = ans?.is_correct ?? false;
            return (
              <div key={q.id} className="rounded-2xl border border-border bg-card p-5 shadow-soft">
                <div className="flex items-start gap-3">
                  {correct ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success" />
                  ) : (
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-destructive" />
                  )}
                  <h3 className="font-medium leading-snug">{qi + 1}. {q.text}</h3>
                </div>
                <div className="mt-3 space-y-2 pl-8">
                  {q.options.map((o) => {
                    const isSel = o.id === selectedId;
                    const tone = o.is_correct
                      ? "border-success/40 bg-success/10 text-foreground"
                      : isSel
                        ? "border-destructive/40 bg-destructive/10 text-foreground"
                        : "border-border text-muted-foreground";
                    return (
                      <div key={o.id} className={`flex items-center justify-between rounded-lg border px-3 py-2 text-sm ${tone}`}>
                        <span>{o.text}</span>
                        {o.is_correct && <span className="text-xs font-semibold text-success">Correct</span>}
                        {isSel && !o.is_correct && <span className="text-xs font-semibold text-destructive">Your answer</span>}
                      </div>
                    );
                  })}
                </div>
                {q.explanation && (
                  <p className="mt-3 ml-8 rounded-lg bg-secondary/60 p-3 text-sm text-secondary-foreground">
                    <span className="font-semibold">Why: </span>{q.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
