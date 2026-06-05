import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, Loader2, XCircle, Info } from "lucide-react";
import { toast } from "sonner";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/lib/auth-context";
import { supabase } from "@/integrations/supabase/client";
import { fetchQuestionsWithOptions, fetchSession } from "@/lib/quiz";

export const Route = createFileRoute("/exams/$examId/session")({
  validateSearch: (search: Record<string, unknown>) => ({
    session: typeof search.session === "string" ? search.session : "",
  }),
  component: SessionPage,
});

function SessionPage() {
  const { examId } = Route.useParams();
  const { session: sessionId } = Route.useSearch();
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);

  useEffect(() => {
    if (!loading && !user) navigate({ to: "/login" });
  }, [user, loading, navigate]);

  const { data: questions, isLoading: questionsLoading } = useQuery({
    queryKey: ["session-questions", examId],
    queryFn: () => fetchQuestionsWithOptions(examId),
  });

  const { data: session, isLoading: sessionLoading } = useQuery({
    queryKey: ["session", sessionId],
    queryFn: () => fetchSession(sessionId),
    enabled: !!sessionId,
  });

  const isPracticeMode = session?.mode === 'practice';
  const total = questions?.length ?? 0;
  const current = questions?.[index];
  const answeredCount = useMemo(() => Object.keys(answers).length, [answers]);
  const selectedAnswer = current ? answers[current.id] : null;
  const correctOption = current?.options.find(o => o.is_correct);
  const isAnswerCorrect = selectedAnswer === correctOption?.id;

  const select = (optionId: string) => {
    if (!current) return;
    setAnswers((prev) => ({ ...prev, [current.id]: optionId }));
    // In practice mode, show feedback immediately
    if (isPracticeMode) {
      setShowFeedback(true);
    }
  };

  const goToNext = () => {
    setShowFeedback(false);
    setIndex((i) => i + 1);
  };

  const goToPrevious = () => {
    setShowFeedback(false);
    setIndex((i) => i - 1);
  };

  const submit = async () => {
    if (!questions || !sessionId) return;
    setSubmitting(true);
    let score = 0;
    const rows = questions.map((q) => {
      const selectedId = answers[q.id] ?? null;
      const isCorrect = !!q.options.find((o) => o.id === selectedId)?.is_correct;
      if (isCorrect) score += 1;
      return { session_id: sessionId, question_id: q.id, selected_option_id: selectedId, is_correct: isCorrect };
    });

    const { error: aErr } = await supabase.from("user_answers").insert(rows);
    const { error: sErr } = await supabase
      .from("exam_sessions")
      .update({ score, completed_at: new Date().toISOString() })
      .eq("id", sessionId);

    setSubmitting(false);
    if (aErr || sErr) return toast.error("Could not save your answers. Please try again.");
    navigate({ to: "/results/$sessionId", params: { sessionId } });
  };

  if (loading || questionsLoading || sessionLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="flex justify-center py-24"><Loader2 className="h-7 w-7 animate-spin text-primary" /></div>
      </div>
    );
  }

  if (!sessionId || !questions || total === 0 || !session) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <p className="py-24 text-center text-muted-foreground">This session is unavailable.</p>
      </div>
    );
  }

  const isLast = index === total - 1;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
        <div className="mb-6">
          <div className="mb-2 flex items-center justify-between text-sm font-medium">
            <span className="text-muted-foreground">Question {index + 1} of {total}</span>
            <div className="flex items-center gap-3">
              <span className="text-primary">{answeredCount}/{total} answered</span>
              {isPracticeMode && (
                <span className="rounded-full bg-primary/10 px-2 py-1 text-xs font-medium text-primary">
                  Practice Mode
                </span>
              )}
              {!isPracticeMode && (
                <span className="rounded-full bg-destructive/10 px-2 py-1 text-xs font-medium text-destructive">
                  Exam Mode
                </span>
              )}
            </div>
          </div>
          <Progress value={((index + 1) / total) * 100} />
        </div>

        {current && (
          <div className="space-y-4">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-card sm:p-8">
              <h1 className="font-display text-xl font-semibold leading-snug text-balance">{current.text}</h1>
              <div className="mt-6 space-y-3">
                {current.options.map((o, i) => {
                  const selected = answers[current.id] === o.id;
                  const isCorrect = o.is_correct;
                  const showCorrect = isPracticeMode && showFeedback && isCorrect;
                  const showWrong = isPracticeMode && showFeedback && selected && !isCorrect;

                  return (
                    <button
                      key={o.id}
                      onClick={() => select(o.id)}
                      disabled={isPracticeMode && showFeedback}
                      className={`flex w-full items-center gap-3 rounded-xl border p-4 text-left transition-all ${showCorrect
                          ? "border-green-500 bg-green-50 dark:bg-green-950/20"
                          : showWrong
                            ? "border-red-500 bg-red-50 dark:bg-red-950/20"
                            : selected
                              ? "border-primary bg-secondary shadow-soft"
                              : "border-border bg-background hover:border-primary/50 hover:bg-secondary/40"
                        } ${isPracticeMode && showFeedback ? "cursor-not-allowed" : ""}`}
                    >
                      <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-sm font-semibold ${showCorrect
                          ? "border-green-500 bg-green-500 text-white"
                          : showWrong
                            ? "border-red-500 bg-red-500 text-white"
                            : selected
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-border text-muted-foreground"
                        }`}>
                        {showCorrect ? (
                          <CheckCircle2 className="h-4 w-4" />
                        ) : showWrong ? (
                          <XCircle className="h-4 w-4" />
                        ) : selected ? (
                          <CheckCircle2 className="h-4 w-4" />
                        ) : (
                          String.fromCharCode(65 + i)
                        )}
                      </span>
                      <span className="flex-1 text-sm sm:text-base">{o.text}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Practice Mode Feedback */}
            {isPracticeMode && showFeedback && current.explanation && (
              <div className={`rounded-xl border p-4 ${isAnswerCorrect
                  ? "border-green-500 bg-green-50 dark:bg-green-950/20"
                  : "border-orange-500 bg-orange-50 dark:bg-orange-950/20"
                }`}>
                <div className="flex gap-3">
                  <Info className={`h-5 w-5 shrink-0 ${isAnswerCorrect ? "text-green-600 dark:text-green-400" : "text-orange-600 dark:text-orange-400"
                    }`} />
                  <div>
                    <p className={`font-semibold ${isAnswerCorrect ? "text-green-900 dark:text-green-100" : "text-orange-900 dark:text-orange-100"
                      }`}>
                      {isAnswerCorrect ? "Correct!" : "Incorrect"}
                    </p>
                    <p className={`mt-1 text-sm ${isAnswerCorrect ? "text-green-800 dark:text-green-200" : "text-orange-800 dark:text-orange-200"
                      }`}>
                      {current.explanation}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        <div className="mt-6 flex items-center justify-between gap-3">
          <Button
            variant="outline"
            disabled={index === 0}
            onClick={goToPrevious}
          >
            Previous
          </Button>
          {isLast ? (
            <Button onClick={submit} disabled={submitting}>
              {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Submit & see results
            </Button>
          ) : (
            <Button
              onClick={goToNext}
              disabled={isPracticeMode && !showFeedback && !selectedAnswer}
            >
              Next
              <ArrowRight className="ml-1.5 h-4 w-4" />
            </Button>
          )}
        </div>
      </main>
    </div>
  );
}
