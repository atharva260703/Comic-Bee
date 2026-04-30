import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, Maximize2 } from "lucide-react";
import logo from "@/assets/comic-bee-logo.png";
import { classes, getSubject, getChapter, scienceChapters } from "@/data/curriculum";

export const Route = createFileRoute("/class/$classId/subjects/$subjectId/chapter/$chapterId")({
  component: ReaderPage,
  loader: ({ params }) => {
    const cls = classes.find((c) => String(c.id) === params.classId);
    const subject = getSubject(params.subjectId);
    const chapter = getChapter(Number(params.chapterId));
    if (!cls || !subject || !chapter) throw notFound();
    return { cls, subject, chapter };
  },
  head: ({ params }) => ({
    meta: [
      { title: `Chapter ${params.chapterId} — Comic Bee` },
      { name: "description", content: `Read the comic for chapter ${params.chapterId}.` },
    ],
  }),
  errorComponent: ({ error }) => (
    <div className="min-h-screen flex items-center justify-center p-6 text-center">
      <p className="text-destructive">{error.message}</p>
    </div>
  ),
  notFoundComponent: () => (
    <div className="min-h-screen flex items-center justify-center p-6 text-center">
      <p>Chapter not found. <Link to="/classes" className="text-brand underline">Back to classes</Link></p>
    </div>
  ),
});

function ReaderPage() {
  const { cls, subject, chapter } = Route.useLoaderData();
  const navigate = useNavigate();
  const [zoom, setZoom] = useState(100);
  const [page, setPage] = useState(1);
  const totalPages = 10;

  const idx = scienceChapters.findIndex((c) => c.number === chapter.number);
  const prev = scienceChapters[idx - 1];
  const next = scienceChapters[idx + 1];

  return (
    <main className="min-h-screen bg-background flex flex-col">
      <header className="border-b border-border bg-card/60 backdrop-blur px-6 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          <Link
            to="/class/$classId/subjects/$subjectId"
            params={{ classId: String(cls.id), subjectId: subject.id }}
            className="inline-flex items-center gap-2 text-foreground hover:text-brand transition shrink-0"
          >
            <ArrowLeft size={18} /> Back
          </Link>
          <img src={logo} alt="" width={40} height={40} className="rounded-lg shadow-soft" style={{ width: 40, height: 40 }} />
          <span className="font-comic text-xl text-brand hidden sm:inline">COMIC BEE</span>
        </div>
        <div className="text-center min-w-0">
          <h1 className="font-comic text-lg sm:text-2xl truncate">CHAPTER {chapter.number}: {chapter.title.toUpperCase()}</h1>
          <p className="text-xs text-muted-foreground">{cls.title} • {subject.name}</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button onClick={() => setZoom((z) => Math.max(50, z - 10))} className="p-2 rounded-lg hover:bg-accent" aria-label="Zoom out"><ZoomOut size={18} /></button>
          <span className="text-sm w-12 text-center tabular-nums">{zoom}%</span>
          <button onClick={() => setZoom((z) => Math.min(200, z + 10))} className="p-2 rounded-lg hover:bg-accent" aria-label="Zoom in"><ZoomIn size={18} /></button>
          <button className="p-2 rounded-lg hover:bg-accent" aria-label="Fullscreen"><Maximize2 size={18} /></button>
        </div>
      </header>

      <section className="flex-1 px-6 py-6">
        <div
          className="mx-auto bg-card border border-border rounded-2xl shadow-card overflow-hidden"
          style={{ maxWidth: `${(900 * zoom) / 100}px` }}
        >
          <div className="aspect-[3/4] bg-gradient-to-br from-emerald-900 to-slate-900 flex items-center justify-center text-center p-10">
            <div>
              <p className="font-comic text-4xl md:text-6xl text-white drop-shadow-lg">
                {chapter.number}. {chapter.title.toUpperCase()}
              </p>
              <p className="font-comic text-white/90 mt-4 text-lg">A COMICAL WAY OF EXPLORING THE WORLD</p>
              <p className="text-white/70 text-sm mt-8">Page {page} preview</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-border bg-card/60 px-6 py-4 flex items-center justify-between">
        <button
          onClick={() => {
            if (page > 1) setPage(page - 1);
            else if (prev) navigate({ to: "/class/$classId/subjects/$subjectId/chapter/$chapterId", params: { classId: String(cls.id), subjectId: subject.id, chapterId: String(prev.number) } });
          }}
          disabled={page === 1 && !prev}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-input hover:bg-accent disabled:opacity-40 disabled:cursor-not-allowed transition"
        >
          <ChevronLeft size={18} /> Previous
        </button>
        <p className="text-sm">Page <span className="font-semibold">{page}</span> of {totalPages}</p>
        <button
          onClick={() => {
            if (page < totalPages) setPage(page + 1);
            else if (next) navigate({ to: "/class/$classId/subjects/$subjectId/chapter/$chapterId", params: { classId: String(cls.id), subjectId: subject.id, chapterId: String(next.number) } });
          }}
          disabled={page === totalPages && !next}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-brand text-primary-foreground font-medium disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-95 transition"
        >
          Next <ChevronRight size={18} />
        </button>
      </footer>
    </main>
  );
}
