import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  ArrowUp,
  Github,
  Linkedin,
  Mail,
  Phone,
  Download,
  Moon,
  Sun,
  Sparkles,
  GraduationCap,
  Award,
  Trophy,
  Code2,
  Database,
  Palette,
  Wrench,
  BrainCircuit,
  X,
  ExternalLink,
  ShoppingBag,
  CheckCircle2,
} from "lucide-react";
import portrait from "@/assets/pritika.jpeg";

type Project = {
  id: string;
  title: string;
  type: string;
  tag?: string;
  description: string;
  icon: React.ReactNode;
  stack: string[];
  features: string[];
  challenges: string[];
  github: string;
  detailsUrl?: string;
};

const PROJECTS: Project[] = [
  {
    id: "wishlist",
    title: "Online Shopping Wishlist",
    type: "Full Stack Web Application",
    tag: "Featured Project",
    description:
      "A wishlist-based shopping application with authentication, real-time data handling and a fully responsive interface.",
    icon: <ShoppingBag className="size-5" />,
    stack: ["HTML", "CSS", "JavaScript", "Python", "Django", "MySQL"],
    features: [
      "User authentication system",
      "Dynamic wishlist management",
      "Responsive, mobile-first design",
      "Backend integration with Django",
      "Real-time data handling",
      "Cross-device compatibility",
    ],
    challenges: [
      "Designing a clean schema in MySQL to handle user-specific wishlist items",
      "Implementing secure authentication and session handling in Django",
      "Building a responsive UI that feels modern without heavy frameworks",
    ],
    github: "https://github.com/pritikavelmurugan9-alt/My-Project/blob/main/Wishlist.html",
    detailsUrl: "https://drive.google.com/file/d/1TLW3zoJkYIawRyCIBN_gYJYZlQAiEMnD/view?usp=sharing",
  },
];

const SKILLS = [
  { label: "Programming", icon: <Code2 className="size-4" />, items: ["Python", "Java (Basic)"] },
  { label: "Frontend", icon: <Palette className="size-4" />, items: ["HTML", "CSS", "JavaScript"] },
  { label: "Backend", icon: <Database className="size-4" />, items: ["Django (Basic)", "MySQL (Basic)"] },
  { label: "UI / UX", icon: <Sparkles className="size-4" />, items: ["Responsive Design", "UI/UX Principles"] },
  { label: "Tools", icon: <Wrench className="size-4" />, items: ["Git", "GitHub", "VS Code"] },
  {
    label: "AI & Technology",
    icon: <BrainCircuit className="size-4" />,
    items: ["Artificial Intelligence", "Problem Solving", "Modern Web Tech"],
  },
];

const ACHIEVEMENTS = [
  { icon: <Trophy className="size-5" />, text: "Completed Django Certification" },
  { icon: <Code2 className="size-5" />, text: "Built Full Stack Web Application" },
  { icon: <GraduationCap className="size-5" />, text: "Pursuing B.Sc Computer Science with AI" },
];

const CERTIFICATES = [
  {
    title: "Web Application Development using Django",
    issuer: "Futuro Focus",
    certificateUrl: "https://drive.google.com/file/d/1SmPJfz9ml3UhMHd4nqgnxPUAC_ZqZ8M5/view?usp=sharing",
  },
];

const NAV = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export function Portfolio() {
  const [dark, setDark] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const total = h.scrollHeight - h.clientHeight;
      setProgress(total > 0 ? (h.scrollTop / total) * 100 : 0);
      setShowTop(h.scrollTop > 600);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = activeProject ? "hidden" : "";
  }, [activeProject]);

  return (
    <div className="relative min-h-screen">
      {/* Scroll progress */}
      <div
        className="fixed top-0 left-0 z-50 h-[2px]"
        style={{ width: `${progress}%`, background: "var(--gradient-gold)" }}
      />

      {/* Nav */}
      <header className="fixed top-4 left-1/2 z-40 -translate-x-1/2 w-[min(94%,960px)]">
        <nav className="glass rounded-full flex items-center justify-between pl-5 pr-2 py-2 shadow-[var(--shadow-soft)]">
          <a href="#top" className="font-display text-lg tracking-tight">
            Pritika<span className="text-accent">.</span>
          </a>
          <div className="hidden md:flex items-center gap-1">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-full"
              >
                {n.label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setDark((d) => !d)}
              aria-label="Toggle theme"
              className="size-9 grid place-items-center rounded-full hover:bg-muted transition-colors"
            >
              {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </button>
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-1 rounded-full bg-primary text-primary-foreground text-sm px-4 py-2 hover:opacity-90 transition"
            >
              Let's talk <ArrowUpRight className="size-3.5" />
            </a>
          </div>
        </nav>
      </header>

      <main id="top" className="pt-32 sm:pt-40">
        {/* HERO */}
        <section className="mx-auto max-w-6xl px-6 pb-24">
          <div className="grid lg:grid-cols-[1.15fr_1fr] gap-12 lg:gap-16 items-center">
            <div className="animate-fade-up">
              <span className="inline-flex items-center gap-2 glass rounded-full px-3 py-1.5 text-xs text-foreground/80 mb-6">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-75 animate-ping" />
                  <span className="relative inline-flex rounded-full size-2 bg-accent" />
                </span>
                Open to Internships & Learning Opportunities
              </span>
              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[1.02] tracking-tight">
                Hi, I'm <span className="text-gradient">Pritika V</span>
              </h1>
              <p className="mt-5 font-mono text-sm sm:text-base text-accent">
                AI Enthusiast · Web Developer · Future AI Engineer
              </p>
              <p className="mt-6 text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed">
                Passionate about combining Artificial Intelligence and modern web technologies to
                create smart, user-friendly and impactful digital solutions.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-5 py-3 text-sm font-medium hover-lift"
                >
                  View Projects <ArrowUpRight className="size-4" />
                </a>
                <a
                  href="#resume"
                  className="inline-flex items-center gap-2 rounded-full glass px-5 py-3 text-sm font-medium hover:bg-muted transition"
                >
                  <Download className="size-4" /> Download Resume
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-medium hover:border-accent transition"
                >
                  Contact Me
                </a>
              </div>

              <dl className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  ["AI", "Student"],
                  ["Web", "Developer"],
                  ["1+", "Project"],
                  ["Django", "Certified"],
                ].map(([k, v]) => (
                  <div key={v} className="glass rounded-2xl px-4 py-4">
                    <dt className="font-display text-2xl text-gradient leading-none">{k}</dt>
                    <dd className="mt-1 text-xs text-muted-foreground uppercase tracking-wider">
                      {v}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Portrait */}
            <a href="#about" className="relative mx-auto w-64 sm:w-80 animate-scale-in group block cursor-pointer" aria-label="Go to About section">
              <div className="absolute -inset-6 rounded-full gold-glow opacity-70 blur-xl transition duration-500 group-hover:opacity-100" />
              <div className="relative glass-strong rounded-full p-2 hover-lift">
                <div
                  className="absolute inset-0 rounded-full pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(135deg, color-mix(in oklab, var(--gold) 40%, transparent), transparent 60%)",
                    mixBlendMode: "overlay",
                  }}
                />
                <img
                  src={portrait}
                  alt="Portrait of Pritika V"
                  width={800}
                  height={800}
                  className="rounded-full w-full h-auto object-cover aspect-square transition duration-500 group-hover:scale-[1.02]"
                />
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 glass rounded-full px-4 py-2 flex items-center gap-2 shadow-lg w-max z-10 transition duration-300 group-hover:-translate-y-1">
                  <span className="size-2 rounded-full bg-accent animate-pulse-glow" />
                  <p className="text-xs font-medium">Exploring AI Engineering</p>
                </div>
              </div>
            </a>
          </div>
        </section>

        {/* ABOUT + EDUCATION */}
        <section id="about" className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid lg:grid-cols-[1.4fr_1fr] gap-10">
            <div>
              <SectionLabel>About</SectionLabel>
              <h2 className="font-display text-3xl sm:text-4xl mt-3 mb-6 leading-tight">
                A computer science student building toward{" "}
                <span className="text-gradient">intelligent technology</span>.
              </h2>
              <div className="space-y-4 text-muted-foreground text-base sm:text-lg leading-relaxed max-w-2xl">
                <p>
                  I'm a B.Sc Computer Science with Artificial Intelligence student at DG Vaishnav
                  College, Chennai.
                </p>
                <p>
                  I'm passionate about AI, web development, and building innovative digital
                  products — applications that combine modern technologies with practical solutions
                  to real-world problems.
                </p>
                <p>
                  My goal is to become a skilled AI Engineer and contribute to the future of
                  intelligent technology.
                </p>
              </div>
            </div>

            <div id="education" className="glass rounded-3xl p-7 hover-lift self-start">
              <div className="flex items-center gap-2 text-accent text-sm mb-3">
                <GraduationCap className="size-4" /> Education
              </div>
              <h3 className="font-display text-xl leading-snug">
                B.Sc Computer Science with Artificial Intelligence
              </h3>
              <p className="mt-3 text-sm text-muted-foreground">DG Vaishnav College, Chennai</p>
              <p className="mt-1 font-mono text-xs text-foreground/70">2025 — Present</p>
              <div className="mt-6 pt-6 border-t border-border/60">
                <p className="text-xs uppercase tracking-wider text-muted-foreground mb-3">
                  Focus Areas
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Artificial Intelligence", "Web Development", "Data Structures", "Problem Solving"].map(
                    (t) => (
                      <span key={t} className="text-xs px-2.5 py-1 rounded-full bg-secondary">
                        {t}
                      </span>
                    ),
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="mx-auto max-w-6xl px-6 py-20">
          <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
            <div>
              <SectionLabel>Projects</SectionLabel>
              <h2 className="font-display text-3xl sm:text-4xl mt-3">Selected work</h2>
            </div>
            <p className="text-sm text-muted-foreground max-w-sm">
              A glimpse into what I've been building. More projects coming as I grow.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {PROJECTS.map((p) => (
              <article
                key={p.id}
                className="glass rounded-3xl p-7 hover-lift flex flex-col group"
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="size-11 rounded-2xl grid place-items-center bg-primary text-primary-foreground">
                    {p.icon}
                  </div>
                  {p.tag && (
                    <span className="text-[11px] font-medium uppercase tracking-wider px-2.5 py-1 rounded-full text-gold border border-[color:var(--gold)]/40">
                      {p.tag}
                    </span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground font-mono">{p.type}</p>
                <h3 className="font-display text-2xl mt-2 mb-3">{p.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{p.description}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="text-[11px] px-2 py-1 rounded-md bg-secondary text-secondary-foreground"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <div className="mt-7 flex items-center gap-3">
                  {p.detailsUrl ? (
                    <a
                      href={p.detailsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-primary text-primary-foreground px-4 py-2 text-sm hover:opacity-90 transition"
                    >
                      View Details <ArrowUpRight className="size-3.5" />
                    </a>
                  ) : (
                    <button
                      onClick={() => setActiveProject(p)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-primary text-primary-foreground px-4 py-2 text-sm hover:opacity-90 transition"
                    >
                      View Details <ArrowUpRight className="size-3.5" />
                    </button>
                  )}
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm hover:border-accent transition"
                  >
                    <Github className="size-3.5" /> GitHub
                  </a>
                </div>
              </article>
            ))}

            <div className="glass rounded-3xl p-7 border-dashed flex flex-col items-start justify-center min-h-[260px]">
              <Sparkles className="size-5 text-accent mb-3" />
              <h3 className="font-display text-xl mb-2">More on the way</h3>
              <p className="text-sm text-muted-foreground">
                AI-powered tools and experiments are in progress. Check back soon.
              </p>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="mx-auto max-w-6xl px-6 py-20">
          <SectionLabel>Skills</SectionLabel>
          <h2 className="font-display text-3xl sm:text-4xl mt-3 mb-10">Toolbox</h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SKILLS.map((g) => (
              <div key={g.label} className="glass rounded-2xl p-6 hover-lift">
                <div className="flex items-center gap-2 text-accent mb-4 text-sm">
                  {g.icon}
                  <span className="uppercase tracking-wider text-xs text-muted-foreground">
                    {g.label}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <span
                      key={s}
                      className="text-sm px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CERTIFICATIONS + LEARNING */}
        <section className="mx-auto max-w-6xl px-6 py-20 grid lg:grid-cols-2 gap-6">
          <div className="glass-strong rounded-3xl p-8 hover-lift relative overflow-hidden">
            <div className="absolute -top-10 -right-10 size-40 rounded-full opacity-50 blur-3xl"
              style={{ background: "var(--gradient-gold)" }}
            />
            <SectionLabel>Certifications</SectionLabel>
            {CERTIFICATES.map((cert) => (
              <div key={cert.title} className="mt-6 flex items-start gap-4">
                <div className="size-12 grid place-items-center rounded-2xl text-primary-foreground"
                  style={{ background: "var(--gradient-primary)" }}
                >
                  <Award className="size-5" />
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-xl leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">{cert.issuer}</p>
                  <a
                    href={cert.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm text-accent hover:underline"
                  >
                    View Certificate <ExternalLink className="size-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="glass rounded-3xl p-8 hover-lift">
            <SectionLabel>Currently Learning</SectionLabel>
            <h3 className="font-display text-2xl mt-4 mb-3">
              Exploring <span className="text-gradient">Artificial Intelligence</span>
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Frontend developer and AI enthusiast continuously learning emerging technologies to
              create innovative, scalable and user-centric digital solutions.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 glass rounded-full px-3 py-1.5 text-xs">
              <span className="size-2 rounded-full bg-accent animate-pulse-glow" />
              Learning & Growing
            </div>
          </div>
        </section>

        {/* ACHIEVEMENTS */}
        <section className="mx-auto max-w-6xl px-6 py-20">
          <SectionLabel>Achievements</SectionLabel>
          <h2 className="font-display text-3xl sm:text-4xl mt-3 mb-10">Milestones</h2>
          <div className="grid sm:grid-cols-3 gap-5">
            {ACHIEVEMENTS.map((a) => (
              <div key={a.text} className="glass rounded-2xl p-6 hover-lift flex items-start gap-4">
                <div className="size-10 grid place-items-center rounded-xl bg-accent text-accent-foreground shrink-0">
                  {a.icon}
                </div>
                <p className="text-sm font-medium leading-snug pt-1.5">{a.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="mx-auto max-w-5xl px-6 py-24">
          <div className="glass-strong rounded-[2rem] p-10 sm:p-14 text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-40 pointer-events-none"
              style={{ background: "var(--gradient-hero)" }}
            />
            <div className="relative">
              <SectionLabel>Contact</SectionLabel>
              <h2 className="font-display text-4xl sm:text-5xl mt-4 leading-tight">
                Let's build something <span className="text-gradient">meaningful</span>.
              </h2>
              <p className="mt-4 text-muted-foreground max-w-lg mx-auto">
                Open to internships, collaborations and conversations about AI, web and tech.
              </p>

              <div className="mt-10 flex flex-wrap justify-center gap-3">
                <ContactPill href="mailto:pritikavelmurugan9@gmail.com" icon={<Mail className="size-4" />}>
                  pritikavelmurugan9@gmail.com
                </ContactPill>
                <ContactPill href="tel:+919498111334" icon={<Phone className="size-4" />}>
                  +91 94981 11334
                </ContactPill>
              </div>

              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <SocialBtn href="https://www.linkedin.com/" icon={<Linkedin className="size-4" />} label="LinkedIn" />
                <SocialBtn href="https://github.com/" icon={<Github className="size-4" />} label="GitHub" />
                <SocialBtn href="#" icon={<Download className="size-4" />} label="Resume" primary />
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-border/60 mt-10">
          <div className="mx-auto max-w-6xl px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="font-display text-lg">
              Pritika V<span className="text-accent">.</span>
            </p>
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} Pritika V — Designed & built with care.
            </p>
            <div className="flex items-center gap-3 text-muted-foreground">
              <a href="https://github.com/" aria-label="GitHub" className="hover:text-foreground transition">
                <Github className="size-4" />
              </a>
              <a href="https://www.linkedin.com/" aria-label="LinkedIn" className="hover:text-foreground transition">
                <Linkedin className="size-4" />
              </a>
              <a href="mailto:pritikavelmurugan9@gmail.com" aria-label="Email" className="hover:text-foreground transition">
                <Mail className="size-4" />
              </a>
            </div>
          </div>
        </footer>
      </main>

      {/* Back to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className={`fixed bottom-6 right-6 z-40 size-11 grid place-items-center rounded-full glass-strong gold-glow hover-lift transition-opacity ${
          showTop ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <ArrowUp className="size-4" />
      </button>

      {/* Project modal */}
      {activeProject && (
        <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
      )}
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-accent">
      <span className="h-px w-6 bg-accent" />
      {children}
    </span>
  );
}

function ContactPill({
  href,
  icon,
  children,
}: {
  href: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      className="inline-flex items-center gap-2 rounded-full glass px-4 py-2.5 text-sm hover:border-accent transition"
    >
      {icon}
      {children}
    </a>
  );
}

function SocialBtn({
  href,
  icon,
  label,
  primary,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  primary?: boolean;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition hover-lift ${
        primary
          ? "bg-primary text-primary-foreground"
          : "glass hover:bg-muted"
      }`}
    >
      {icon}
      {label}
    </a>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[90] grid place-items-center p-4 animate-fade-up"
      style={{ background: "color-mix(in oklab, var(--foreground) 35%, transparent)" }}
      onClick={onClose}
    >
      <div
        className="relative max-w-2xl w-full max-h-[88vh] overflow-y-auto glass-strong rounded-3xl p-8 sm:p-10 animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-5 right-5 size-9 grid place-items-center rounded-full hover:bg-muted transition"
        >
          <X className="size-4" />
        </button>

        <p className="text-xs text-accent uppercase tracking-wider font-mono">{project.type}</p>
        <h3 className="font-display text-3xl mt-2 mb-3">{project.title}</h3>
        <p className="text-muted-foreground leading-relaxed">{project.description}</p>

        <ModalBlock title="Key Features">
          <ul className="space-y-2">
            {project.features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="size-4 text-accent mt-0.5 shrink-0" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </ModalBlock>

        <ModalBlock title="Technologies">
          <div className="flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <span key={s} className="text-xs px-2.5 py-1 rounded-md bg-secondary">
                {s}
              </span>
            ))}
          </div>
        </ModalBlock>

        <ModalBlock title="Challenges Solved">
          <ul className="space-y-2">
            {project.challenges.map((c) => (
              <li key={c} className="text-sm text-muted-foreground leading-relaxed">
                — {c}
              </li>
            ))}
          </ul>
        </ModalBlock>

        <ModalBlock title="Screenshots">
          <div className="grid grid-cols-2 gap-3">
            {[0, 1].map((i) => (
              <div
                key={i}
                className="aspect-video rounded-xl bg-secondary grid place-items-center text-xs text-muted-foreground"
              >
                Coming soon
              </div>
            ))}
          </div>
        </ModalBlock>

        <div className="mt-8 flex gap-3">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-5 py-2.5 text-sm hover:opacity-90 transition"
          >
            <Github className="size-4" /> View Repository
          </a>
        </div>
      </div>
    </div>
  );
}

function ModalBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-6 pt-6 border-t border-border/60">
      <p className="text-xs uppercase tracking-wider text-muted-foreground mb-3">{title}</p>
      {children}
    </div>
  );
}
