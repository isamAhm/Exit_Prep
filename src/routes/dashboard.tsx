import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { Loader2, BookOpen, Target, TrendingUp, Trophy } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid } from "recharts";
import { Navbar } from "@/components/layout/Navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth-context";
import { fetchUserSessions } from "@/lib/quiz";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — Quizly" }] }),
  component: DashboardPage,
});

function DashboardPage() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) navigate({ to: "/login" });
  }, [user, loading, navigate]);

  const { data: sessions, isLoading } = useQuery({
    queryKey: ["user-sessions", user?.id],
    queryFn: () => fetchUserSessions(user!.id),
    enabled: !!user,
  });

  const completed = (sessions ?? []).filter((s) => s.completed_at);
  const avg = completed.length
    ? Math.round(completed.reduce((sum, s) => sum + ((s.score ?? 0) / s.total_questions) * 100, 0) / completed.length)
    : 0;
  const best = completed.length
    ? Math.max(...completed.map((s) => Math.round(((s.score ?? 0) / s.total_questions) * 100)))
    : 0;

  const chartData = [...completed]
    .reverse()
    .map((s, i) => ({ name: `#${i + 1}`, score: Math.round(((s.score ?? 0) / s.total_questions) * 100) }));

  const stats = [
    { icon: BookOpen, label: "Attempts", value: completed.length },
    { icon: Target, label: "Average", value: `${avg}%` },
    { icon: Trophy, label: "Best", value: `${best}%` },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <h1 className="font-display text-3xl font-bold sm:text-4xl">Your progress</h1>
        <p className="mt-2 text-muted-foreground">Track your attempts and watch your scores improve.</p>

        {loading || isLoading ? (
          <div className="flex justify-center py-20"><Loader2 className="h-7 w-7 animate-spin text-primary" /></div>
        ) : (
          <>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {stats.map((s) => (
                <div key={s.label} className="rounded-2xl border border-border bg-card p-6 shadow-soft">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-primary">
                    <s.icon className="h-5 w-5" />
                  </span>
                  <div className="mt-4 font-display text-3xl font-bold">{s.value}</div>
                  <div className="text-sm text-muted-foreground">{s.label}</div>
                </div>
              ))}
            </div>

            {chartData.length > 1 && (
              <div className="mt-6 rounded-2xl border border-border bg-card p-6 shadow-soft">
                <div className="mb-4 flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-primary" />
                  <h2 className="font-display text-lg font-semibold">Score trend</h2>
                </div>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                      <XAxis dataKey="name" stroke="var(--muted-foreground)" fontSize={12} />
                      <YAxis domain={[0, 100]} stroke="var(--muted-foreground)" fontSize={12} />
                      <Tooltip
                        contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12 }}
                        formatter={(v) => [`${v}%`, "Score"]}
                      />
                      <Line type="monotone" dataKey="score" stroke="var(--primary)" strokeWidth={3} dot={{ r: 4 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            <h2 className="mt-10 font-display text-xl font-bold">Recent attempts</h2>
            {completed.length === 0 ? (
              <div className="mt-4 rounded-2xl border border-dashed border-border p-12 text-center">
                <p className="text-muted-foreground">No attempts yet.</p>
                <Button className="mt-4" asChild><Link to="/exams">Start your first exam</Link></Button>
              </div>
            ) : (
              <div className="mt-4 space-y-3">
                {completed.map((s) => {
                  const pct = Math.round(((s.score ?? 0) / s.total_questions) * 100);
                  return (
                    <Link
                      key={s.id}
                      to="/results/$sessionId"
                      params={{ sessionId: s.id }}
                      className="flex items-center justify-between rounded-xl border border-border bg-card p-4 shadow-soft transition-colors hover:bg-secondary/40"
                    >
                      <div>
                        <p className="font-medium">{s.exam?.title ?? "Exam"}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(s.completed_at!).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}
                          {" · "}{s.score}/{s.total_questions}
                        </p>
                      </div>
                      <Badge variant={pct >= 50 ? "default" : "secondary"}>{pct}%</Badge>
                    </Link>
                  );
                })}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
