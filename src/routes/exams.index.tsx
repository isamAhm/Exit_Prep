import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, BookOpen, FileText, Loader2 } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { fetchExams, type Exam } from "@/lib/quiz";

export const Route = createFileRoute("/exams/")({
  head: () => ({
    meta: [
      { title: "Practice Exams — Quizly" },
      { name: "description", content: "Browse available mock exams and start a practice session." },
    ],
  }),
  component: ExamsPage,
});

async function fetchExamsWithCounts(): Promise<(Exam & { count: number })[]> {
  const exams = await fetchExams();
  const { data: qs } = await supabase.from("questions").select("exam_id");
  const counts = new Map<string, number>();
  (qs ?? []).forEach((q) => counts.set(q.exam_id, (counts.get(q.exam_id) ?? 0) + 1));
  return exams.map((e) => ({ ...e, count: counts.get(e.id) ?? 0 }));
}

function ExamsPage() {
  const { data: exams, isLoading } = useQuery({
    queryKey: ["exams-with-counts"],
    queryFn: fetchExamsWithCounts,
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="max-w-2xl">
          <h1 className="font-display text-3xl font-bold sm:text-4xl">Practice exams</h1>
          <p className="mt-2 text-muted-foreground">
            Pick a paper and start a focused, question-by-question practice session.
          </p>
        </div>

        {isLoading ? (
          <div className="mt-16 flex justify-center">
            <Loader2 className="h-7 w-7 animate-spin text-primary" />
          </div>
        ) : !exams || exams.length === 0 ? (
          <div className="mt-16 rounded-2xl border border-dashed border-border p-12 text-center text-muted-foreground">
            No exams available yet.
          </div>
        ) : (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {exams.map((exam) => (
              <Link
                key={exam.id}
                to="/exams/$examId"
                params={{ examId: exam.id }}
                className="group flex flex-col rounded-2xl border border-border bg-card p-6 shadow-soft transition-all hover:-translate-y-1 hover:shadow-card"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-hero text-primary-foreground">
                    <BookOpen className="h-5 w-5" />
                  </span>
                  {exam.year && <Badge variant="secondary">{exam.year}</Badge>}
                </div>
                <h2 className="mt-4 font-display text-lg font-semibold leading-snug">{exam.title}</h2>
                <Badge variant="outline" className="mt-2 w-fit">{exam.subject}</Badge>
                {exam.description && (
                  <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">{exam.description}</p>
                )}
                <div className="mt-auto flex items-center justify-between pt-5 text-sm">
                  <span className="flex items-center gap-1.5 text-muted-foreground">
                    <FileText className="h-4 w-4" />
                    {exam.count} questions
                  </span>
                  <span className="flex items-center gap-1 font-medium text-primary">
                    Start
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
