import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Mail, Lock, LogIn } from "lucide-react";
import logo from "@/assets/comic-bee-logo.png";

export const Route = createFileRoute("/")({
  component: LoginPage,
  head: () => ({
    meta: [
      { title: "Sign in — Comic Bee" },
      { name: "description", content: "Sign in to Comic Bee and start learning through fun comics." },
    ],
  }),
});

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (typeof window !== "undefined") {
      window.localStorage.setItem("comic-bee-user", email || "student@school.com");
    }
    navigate({ to: "/classes" });
  }

  return (
    <main className="min-h-screen bg-background flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center text-center">
          <img
            src={logo}
            alt="Comic Bee logo"
            width={140}
            height={140}
            className="rounded-2xl shadow-glow"
            style={{ width: 140, height: 140 }}
          />
          <h1 className="font-comic text-5xl mt-6 gradient-title">COMIC BEE</h1>
          <p className="italic text-muted-foreground mt-2">"Learning through stories begins here. 📚"</p>
        </div>

        <form
          onSubmit={onSubmit}
          className="mt-8 bg-gradient-card rounded-2xl shadow-card p-8 border border-border"
        >
          <h2 className="font-comic text-2xl text-center mb-6">WELCOME BACK! 🐝</h2>

          <label htmlFor="email" className="block text-sm font-medium mb-2">Email Address</label>
          <div className="relative mb-5">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="student@school.com"
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-background border border-input focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30 transition"
            />
          </div>

          <label htmlFor="password" className="block text-sm font-medium mb-2">Password</label>
          <div className="relative mb-6">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-background border border-input focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30 transition"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-brand text-primary-foreground font-comic text-xl py-3 rounded-xl shadow-glow hover:opacity-95 active:scale-[0.99] transition flex items-center justify-center gap-2"
          >
            <LogIn size={20} /> Start Learning!
          </button>

          <p className="text-center text-sm text-muted-foreground mt-5">
            Don't have an account?{" "}
            <Link to="/" className="text-brand font-semibold hover:underline">Sign up</Link>
          </p>
        </form>

        <p className="text-center text-sm italic text-muted-foreground mt-6">
          "The more that you read, the more things you will know." – Dr. Seuss
        </p>
      </div>
    </main>
  );
}
