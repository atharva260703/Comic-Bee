import { Link } from "@tanstack/react-router";
import logo from "@/assets/comic-bee-logo.png";

export function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const dim = size === "lg" ? 96 : size === "sm" ? 40 : 56;
  const text = size === "lg" ? "text-5xl" : size === "sm" ? "text-2xl" : "text-3xl";
  return (
    <Link to="/classes" className="inline-flex items-center gap-3">
      <img
        src={logo}
        alt="Comic Bee logo"
        width={dim}
        height={dim}
        loading="lazy"
        className="rounded-xl shadow-soft"
        style={{ width: dim, height: dim }}
      />
      <span className={`font-comic ${text} text-brand`}>COMIC BEE</span>
    </Link>
  );
}
