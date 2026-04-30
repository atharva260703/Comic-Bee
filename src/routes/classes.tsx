import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { LogOut } from "lucide-react";
import { Logo } from "@/components/comic/Logo";
import { classes } from "@/data/curriculum";

export const Route = createFileRoute("/classes")({
  component: ClassesPage,
  head: () => ({
    meta: [
      { title: "Choose your class — Comic Bee" },
      { name: "description", content: "Pick your class — from Class 5 to Class 10 — and start exploring comics for every subject." },
    ],
  }),
});

function ClassesPage() {
  const navigate = useNavigate();
  function logout() {
    if (typeof window !== "undefined") window.localStorage.removeItem("comic-bee-user");
    navigate({ to: "/" });
  }

  return (
    <main className="min-h-screen bg-background px-6 py-8">
      <div className="max-w-6xl mx-auto">
        <header className="flex items-center justify-between">
          <Logo />
          <button
            onClick={logout}
            className="inline-flex items-center gap-2 border border-input rounded-xl px-4 py-2 text-brand hover:bg-accent transition"
          >
            <LogOut size={18} /> Logout
          </button>
        </header>

        <section className="text-center mt-10">
          <h1 className="font-comic text-4xl md:text-5xl">
            CHOOSE YOUR <span className="gradient-title">CLASS</span> 🎓
          </h1>
          <p className="italic text-muted-foreground mt-3">"Learning through stories begins here. 📚"</p>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {classes.map((c) => (
            <Link
              key={c.id}
              to="/class/$classId/subjects"
              params={{ classId: String(c.id) }}
              className="bg-gradient-card rounded-2xl border border-border shadow-card p-6 flex items-center gap-4 hover:-translate-y-1 hover:shadow-glow transition"
            >
              <div className="text-4xl" aria-hidden>{c.icon}</div>
              <div>
                <h2 className="font-comic text-2xl">{c.title}</h2>
                <p className="text-sm text-muted-foreground">Explore subjects for {c.title}</p>
              </div>
            </Link>
          ))}
        </section>

        <div className="mt-12 max-w-xl mx-auto bg-gradient-card border border-border rounded-2xl shadow-soft py-4 text-center">
          🐝 <span className="font-medium">Fun Fact:</span> Bees can remember human faces!
        </div>
      </div>
    </main>
  );
}
