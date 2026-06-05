import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, BarChart3, CheckCircle2, Lightbulb, Timer } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth-context";
import heroImage from "@/assets/hero.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Quizly — Master Your Exit Exam" },
      { name: "description", content: "Practice realistic mock exams, learn from instant explanations, and watch your scores climb over time with Quizly." },
      { property: "og:title", content: "Quizly — Master Your Exit Exam" },
      { property: "og:description", content: "Practice realistic mock exams, learn from instant explanations, and track your progress." },
    ],
  }),
  component: Index,
});

const features = [
  { icon: BookOpen, title: "Realistic mock exams", desc: "Work through curated exit-exam papers, one question at a time." },
  { icon: Lightbulb, title: "Instant explanations", desc: "Every answer comes with the why, so you actually learn from mistakes." },
  { icon: BarChart3, title: "Progress tracking", desc: "See your score history and improvement trend on your dashboard." },
  { icon: Timer, title: "Exam-style flow", desc: "A focused, distraction-free interface that mirrors the real thing." },
];

function Index() {
  const { user } = useAuth();
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-32 right-0 h-[28rem] w-[28rem] rounded-full bg-gradient-hero opacity-15 blur-3xl" />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
              <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
              Built for exit-exam prep
            </span>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-6xl">
              Study smarter.{" "}
              <span className="bg-gradient-hero bg-clip-text text-transparent">Pass with confidence.</span>
            </h1>
            <p className="mt-5 max-w-md text-lg text-muted-foreground">
              Quizly turns your mock exams into a focused study loop — answer, learn, and track your progress until you're exam-ready.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button size="lg" asChild>
                <Link to={user ? "/exams" : "/login"}>
                  {user ? "Browse exams" : "Get started free"}
                  <ArrowRight className="ml-1.5 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/exams">View exams</Link>
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-glow">
              <img
                src={heroImage}
                alt="Illustration of books, a graduation cap, and progress charts representing exam study"
                className="h-full w-full object-cover"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.title} className="rounded-2xl border border-border bg-card p-6 shadow-soft transition-transform hover:-translate-y-1">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-primary">
                <f.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold">{f.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-hero p-10 text-center shadow-glow sm:p-16">
          <h2 className="font-display text-3xl font-bold text-primary-foreground sm:text-4xl">
            Ready to ace your exit exam?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-primary-foreground/80">
            Create a free account and start your first practice session in under a minute.
          </p>
          <Button size="lg" variant="secondary" className="mt-7" asChild>
            <Link to={user ? "/exams" : "/login"}>
              {user ? "Continue studying" : "Start studying"}
              <ArrowRight className="ml-1.5 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      <footer className="border-t border-border py-8">
        <p className="text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Quizly · Study tool for exit-exam preparation
        </p>
      </footer>
    </div>
  );
}
