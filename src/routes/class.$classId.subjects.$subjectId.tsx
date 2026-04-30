import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, BookOpen, Target } from "lucide-react";
import { Logo } from "@/components/comic/Logo";
import { classes, getSubject, scienceChapters } from "@/data/curriculum";

export const Route = createFileRoute("/class/$classId/subjects/$subjectId")({
  component: ChaptersPage,
  loader: ({ params }) => {
    const cls = classes.find((c) => String(c.id) === params.classId);
    const subject = getSubject(params.subjectId);
    if (!cls || !subject) throw notFound();
    return { cls, subject };
  },
  head: ({ params }) => ({
    meta: [
      { title: `Class ${params.classId} ${params.subjectId} — Comic Bee` },
      { name: "description", content: `Choose a chapter and start reading the ${params.subjectId} comic.` },
    ],
  }),
  errorComponent: ({ error }) => (
    <div className="min-h-screen flex items-center justify-center p-6 text-center">
      <p className="text-destructive">{error.message}</p>
    </div>
  ),
  notFoundComponent: () => (
    <div className="min-h-screen flex items-center justify-center p-6 text-center">
      <p>Subject not found. <Link to="/classes" className="text-brand underline">Back to classes</Link></p>
    </div>
  ),
});

function ChaptersPage() {
  const { cls, subject } = Route.useLoaderData();

  return (
    <main className="min-h-screen bg-background px-6 py-8">
      <div className="max-w-6xl mx-auto">
        <Logo />
        <Link
          to="/class/$classId/subjects"
          params={{ classId: String(cls.id) }}
          className="inline-flex items-center gap-2 mt-6 text-foreground hover:text-brand transition"
        >
          <ArrowLeft size={18} /> Back to Subjects
        </Link>

        <section className="text-center mt-8">
          <p className="text-muted-foreground">{cls.title} • {subject.icon} {subject.name}</p>
          <h1 className="font-comic text-4xl md:text-5xl mt-2">
            CHOOSE A <span className="gradient-title">CHAPTER</span> 📖
          </h1>
          <p className="italic text-muted-foreground mt-3">"Your brain loves stories! 🧠"</p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {scienceChapters.map((ch) => (
            <article key={ch.number} className="bg-gradient-card rounded-2xl border border-border shadow-card p-6 flex flex-col">
              <div className="flex items-center justify-between text-muted-foreground">
                <span className="text-sm">Chapter {ch.number}</span>
                <BookOpen size={18} className="text-brand" />
              </div>
              <h2 className="font-comic text-2xl mt-3">{ch.title}</h2>
              <p className="text-sm text-muted-foreground mt-2 line-clamp-3 flex-1">{ch.description}</p>
              <Link
                to="/class/$classId/subjects/$subjectId/chapter/$chapterId"
                params={{ classId: String(cls.id), subjectId: subject.id, chapterId: String(ch.number) }}
                className="mt-5 bg-gradient-brand text-primary-foreground font-comic text-lg py-3 rounded-xl text-center inline-flex items-center justify-center gap-2 hover:opacity-95 transition"
              >
                <BookOpen size={18} /> Read Comic
              </Link>
            </article>
          ))}
        </section>

        <section className="mt-10 bg-gradient-card border border-border rounded-2xl shadow-soft p-5">
          <div className="flex items-center gap-2 font-medium">
            <Target size={18} className="text-brand" /> Your Progress
          </div>
          <p className="text-sm text-muted-foreground mt-1">0 of {scienceChapters.length} chapters completed</p>
          <div className="mt-3 h-2 rounded-full bg-muted overflow-hidden">
            <div className="h-full w-0 bg-gradient-brand" />
          </div>
        </section>
      </div>
    </main>
  );
}
