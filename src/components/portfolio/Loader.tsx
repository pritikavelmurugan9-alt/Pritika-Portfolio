import { useEffect, useState } from "react";

const ROLES = ["AI Enthusiast", "Web Developer", "Problem Solver", "Future AI Engineer"];
const TAGLINE = "Building Intelligent Digital Experiences Through AI";

export function Loader({ onDone }: { onDone: () => void }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [typed, setTyped] = useState("");
  const [phase, setPhase] = useState<"typing" | "tagline" | "exit">("typing");
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (phase !== "typing") return;
    const current = ROLES[roleIndex];
    if (typed.length < current.length) {
      const t = setTimeout(() => setTyped(current.slice(0, typed.length + 1)), 55);
      return () => clearTimeout(t);
    }
    const hold = setTimeout(() => {
      if (roleIndex < ROLES.length - 1) {
        setTyped("");
        setRoleIndex((i) => i + 1);
      } else {
        setPhase("tagline");
      }
    }, 380);
    return () => clearTimeout(hold);
  }, [typed, roleIndex, phase]);

  useEffect(() => {
    if (phase !== "tagline") return;
    const t = setTimeout(() => setExiting(true), 900);
    const d = setTimeout(() => onDone(), 1500);
    return () => {
      clearTimeout(t);
      clearTimeout(d);
    };
  }, [phase, onDone]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center transition-opacity duration-500 ${
        exiting ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      style={{ background: "var(--background)", backgroundImage: "var(--gradient-hero)" }}
    >
      <div className="glass-strong gold-glow rounded-3xl px-10 py-12 sm:px-16 sm:py-14 text-center max-w-xl mx-4">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">Portfolio</p>
        <h1 className="font-display text-5xl sm:text-6xl text-gradient mb-6 animate-scale-in">
          Pritika V
        </h1>
        <div className="h-8 mb-8 font-mono text-base sm:text-lg text-foreground/85">
          {phase === "typing" ? (
            <span>
              {typed}
              <span className="animate-blink text-accent">|</span>
            </span>
          ) : (
            <span className="animate-fade-up italic text-foreground/75">{TAGLINE}</span>
          )}
        </div>
        <div className="relative h-px w-full overflow-hidden rounded-full bg-border/50">
          <div
            className="absolute inset-y-0 left-0"
            style={{
              background: "var(--gradient-gold)",
              animation: "progress-fill 2.4s cubic-bezier(0.65, 0, 0.35, 1) forwards",
            }}
          />
        </div>
      </div>
    </div>
  );
}
