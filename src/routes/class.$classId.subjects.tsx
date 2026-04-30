import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Logo } from "@/components/comic/Logo";
import { classes, subjects } from "@/data/curriculum";

export const Route = createFileRoute("/class/$classId/subjects")({
  component: SubjectsPage,
  loader: ({ params }) => {
    const cls = classes.find((c) => String(c.id) === params.classId);
    if (!cls) throw notFound();
    return { cls };
  },
  head: ({ params }) => ({
    meta: [
      { title: `Class ${params.classId} subjects — Comic Bee` },
      { name: "description", content: `Pick a subject for Class ${params.classId} and start reading comic-style lessons.` },
    ],
  }),
  errorComponent: ({ error }) => (
    <div className="min-h-screen flex items-center justify-center p-6 text-center">
      <p className="text-destructive">{error.message}</p>
    </div>
  ),
  notFoundComponent: () => (
    <div className="min-h-screen flex items-center justify-center p-6 text-center">
      <p>Class not found. <Link to="/classes" className="text-brand underline">Back to classes</Link></p>
    </div>
  ),
});

function SubjectsPage() {
  const { cls } = Route.useLoaderData();

  return (
    <main className="min-h-screen bg-background px-6 py-8">
      <div className="max-w-6xl mx-auto">
        <Logo />
        <Link to="/classes" className="inline-flex items-center gap-2 mt-6 text-foreground hover:text-brand transition">
          <ArrowLeft size={18} /> Back to Classes
        </Link>

        <section className="text-center mt-8">
          <p className="text-muted-foreground">{cls.title}</p>
          <h1 className="font-comic text-4xl md:text-5xl mt-2">
            PICK YOUR <span className="gradient-title">SUBJECT</span> 📚
          </h1>
          <p className="italic text-muted-foreground mt-3">"Your brain loves stories! 🧠"</p>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {subjects.map((s) => {
            const card = (
              <div
                className={`relative bg-gradient-card rounded-2xl border border-border shadow-card p-6 text-center h-full ${s.available ? "hover:-translate-y-1 hover:shadow-glow transition" : "opacity-75"}`}
              >
                {!s.available && (
                  <span className="absolute top-3 left-4 text-xs font-medium text-muted-foreground">Coming Soon</span>
                )}
                <div className="text-5xl mt-4" aria-hidden>{s.icon}</div>
                <h2 className="font-comic text-2xl mt-4">{s.name}</h2>
                <p className="text-sm text-muted-foreground mt-2">{s.description}</p>
              </div>
            );
            return s.available ? (
              <Link
                key={s.id}
                to="/class/$classId/subjects/$subjectId"
                params={{ classId: String(cls.id), subjectId: s.id }}
              >
                {card}
              </Link>
            ) : (
              <div key={s.id} className="cursor-not-allowed">{card}</div>
            );
          })}
        </section>
      </div>
    </main>
  );
}
