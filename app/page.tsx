"use client";

import {
  ArrowUpRight,
  BookOpenCheck,
  BrainCircuit,
  BriefcaseBusiness,
  CalendarDays,
  Cpu,
  Database,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Network,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useMemo, useState } from "react";

const navItems = ["About", "Projects", "Research", "Experience", "Skills", "Resume", "Contact"];

const projects = [
  {
    title: "Sovereign-Intelligence Agent Network",
    eyebrow: "Local AI / Privacy / Browser Systems",
    tech: ["Next.js 16", "React 19", "WebGPU", "WebRTC", "WebCrypto", "Web Workers", "SQLite"],
    points: [
      "Browser-native AI chat assistant running Llama-3.2-1B locally through WebGPU.",
      "Offloads token generation to a background Web Worker for smooth UI.",
      "CAMP privacy firewall redacts names, emails, and phone numbers before tokenization.",
      "Browser-to-browser database synchronization through WebRTC.",
      "Signed Ed25519 keys stored securely in IndexedDB.",
    ],
    icon: ShieldCheck,
  },
  {
    title: "Smart Learning Planner",
    eyebrow: "Academic AI / Planning / Analytics",
    tech: ["React", "MongoDB", "Node.js", "Groq AI", "Python", "Flask", "Scikit-learn"],
    points: [
      "AI study planner using an MLP model to prioritize topics by deadline and difficulty.",
      "Groq SDK and Llama 3.3 power an academic chat assistant.",
      "Browser-based code compiler built with Monaco Editor.",
      "Learning metrics tracked with Recharts and Framer Motion.",
    ],
    icon: BrainCircuit,
  },
  {
    title: "AI-Powered Job Search Application",
    eyebrow: "Mobile / Data Extraction / Ranking",
    tech: ["Flutter", "Dart", "Python", "Flask", "BeautifulSoup4", "Scikit-learn"],
    points: [
      "Cross-platform mobile job-search app.",
      "Flask REST API scrapes live job listings.",
      "Resume parser built with PyPDF2 and python-docx.",
      "ML model ranks jobs by skill relevance.",
      "User settings stored with shared_preferences.",
    ],
    icon: BriefcaseBusiness,
  },
];

const focusAreas = [
  {
    title: "Local-first AI systems",
    copy: "Running useful models close to the user with browser-native execution, worker isolation, and careful state synchronization.",
    icon: Cpu,
  },
  {
    title: "Privacy-focused software",
    copy: "Designing redaction, key storage, and secure data flows as first-class product architecture, not late-stage patches.",
    icon: ShieldCheck,
  },
  {
    title: "Full-stack product craft",
    copy: "Building interfaces, APIs, data models, and applied ML workflows that stay understandable under real usage.",
    icon: Network,
  },
];

const skillGroups = [
  ["Languages", "Java", "JavaScript", "Dart", "Python", "C++", "SQL"],
  ["Frontend", "React.js", "Next.js", "Flutter", "Tailwind CSS", "HTML5", "CSS3"],
  ["Backend", "Node.js", "Express.js", "Flask", "Groq AI", "REST APIs"],
  ["Databases", "MongoDB", "Firebase", "SQLite OPFS", "IndexedDB", "MySQL"],
  ["Tools and Concepts", "WebGPU", "MLC Web-LLM", "WebRTC", "WebCrypto", "Web Workers", "Git", "GitHub", "Scikit-learn", "Android Studio", "OOP"],
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-mineral">
      <span className="h-px w-9 bg-copper" />
      {children}
    </div>
  );
}

function MagneticCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const background = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, rgba(197, 240, 111, 0.13), transparent 42%)`;

  return (
    <motion.div
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        mouseX.set(event.clientX - rect.left);
        mouseY.set(event.clientY - rect.top);
      }}
      style={{ background }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative overflow-hidden border border-white/10 bg-paper/[0.035] p-6 shadow-quiet backdrop-blur ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-white/[0.08] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="relative">{children}</div>
    </motion.div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.25 });
  const heroY = useTransform(scrollYProgress, [0, 0.22], [0, 120]);
  const portraitY = useTransform(scrollYProgress, [0, 0.22], [0, -70]);

  const currentYear = useMemo(() => new Date().getFullYear(), []);

  return (
    <main className="relative min-h-screen overflow-hidden">
      <motion.div
        className="fixed left-0 top-0 z-50 h-0.5 origin-left bg-signal"
        style={{ scaleX }}
      />
      <div className="noise" />
      <div className="grid-field absolute inset-x-0 top-0 z-0 h-[720px]" />

      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-ink/70 backdrop-blur-xl">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
          <a href="#top" className="flex items-center gap-3 font-semibold">
            <span className="grid h-8 w-8 place-items-center border border-white/15 bg-white/[0.04] text-sm text-signal">
              PR
            </span>
            <span className="hidden text-sm text-paper/86 sm:inline">Pranav Rawat</span>
          </a>
          <div className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="px-3 py-2 text-sm text-paper/68 transition hover:text-paper"
              >
                {item}
              </a>
            ))}
          </div>
          <div className="hidden items-center gap-2 md:flex">
            <a
              aria-label="GitHub"
              href="https://github.com/PranavSinghRawat/Portfolio"
              target="_blank"
              rel="noreferrer"
              className="grid h-9 w-9 place-items-center border border-white/10 text-paper/70 transition hover:border-signal/40 hover:text-signal"
            >
              <Github size={17} />
            </a>
            <a
              href="mailto:pranavrawat0514@gmail.com"
              className="inline-flex h-9 items-center gap-2 border border-white/10 px-4 text-sm text-paper/78 transition hover:border-signal/40 hover:text-paper"
            >
              <Mail size={16} />
              Contact
            </a>
          </div>
          <button
            type="button"
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen((value) => !value)}
            className="grid h-10 w-10 place-items-center border border-white/10 text-paper md:hidden"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>
        {menuOpen && (
          <div className="border-t border-white/10 bg-ink/95 px-5 py-4 md:hidden">
            <div className="grid gap-2">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setMenuOpen(false)}
                  className="py-2 text-sm text-paper/78"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      <section id="top" className="relative z-10 mx-auto min-h-screen max-w-7xl px-5 pb-24 pt-28 md:px-8 md:pt-36">
        <div className="grid min-h-[calc(100vh-9rem)] items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
          <motion.div
            style={{ y: heroY }}
            initial="hidden"
            animate="visible"
            transition={{ staggerChildren: 0.08, delayChildren: 0.12 }}
          >
            <motion.div variants={fadeUp} className="mb-8 inline-flex items-center gap-3 border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium uppercase tracking-[0.2em] text-paper/72">
              <Sparkles size={14} className="text-signal" />
              Full-Stack AI Developer
            </motion.div>
            <motion.h1 variants={fadeUp} className="max-w-5xl font-display text-[clamp(3.35rem,8.6vw,7.65rem)] leading-[0.88] tracking-normal text-paper">
              Pranav Anand Singh Rawat
            </motion.h1>
            <motion.p variants={fadeUp} className="mt-7 max-w-2xl text-balance text-xl leading-8 text-paper/76 md:text-2xl md:leading-9">
              Building local-first AI systems, full-stack products, and privacy-focused software.
            </motion.p>
            <motion.div variants={fadeUp} className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#projects"
                className="inline-flex h-12 items-center justify-center gap-2 bg-paper px-5 text-sm font-semibold text-ink transition hover:bg-signal"
              >
                View Projects
                <ArrowUpRight size={17} />
              </a>
              <a
                href="mailto:pranavrawat0514@gmail.com"
                className="inline-flex h-12 items-center justify-center gap-2 border border-white/14 px-5 text-sm font-semibold text-paper/82 transition hover:border-paper/40 hover:text-paper"
              >
                <Mail size={17} />
                pranavrawat0514@gmail.com
              </a>
            </motion.div>
            <motion.div variants={fadeUp} className="mt-8 grid max-w-2xl grid-cols-1 gap-3 text-sm text-paper/65 sm:grid-cols-3">
              <span className="flex items-center gap-2"><MapPin size={15} className="text-copper" /> Pune, India</span>
              <span className="flex items-center gap-2"><GraduationCap size={15} className="text-copper" /> CGPA 9.1/10</span>
              <span className="flex items-center gap-2"><Database size={15} className="text-copper" /> Local-first systems</span>
            </motion.div>
          </motion.div>

          <motion.div style={{ y: portraitY }} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }} className="relative mx-auto w-full max-w-[460px] lg:ml-auto">
            <div className="absolute -inset-4 border border-white/8" />
            <div className="relative aspect-[4/5] overflow-hidden border border-white/14 bg-[#111312] shadow-quiet">
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(246,242,235,0.10),transparent_38%),radial-gradient(circle_at_70%_20%,rgba(197,240,111,0.15),transparent_28%),linear-gradient(180deg,rgba(151,168,163,0.10),transparent)]" />
              <div className="absolute inset-x-8 top-8 flex items-center justify-between text-xs uppercase tracking-[0.22em] text-paper/42">
                <span>Reserved Portrait</span>
                <span>01</span>
              </div>
              <motion.div
                aria-hidden
                animate={{ rotate: 360 }}
                transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
                className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-paper/18"
              />
              <div className="absolute bottom-8 left-8 right-8 border-t border-white/12 pt-5">
                <p className="font-display text-3xl leading-none text-paper">AI systems with private state and product-grade interfaces.</p>
              </div>
              <div className="absolute inset-y-0 right-0 w-px bg-gradient-to-b from-transparent via-signal/70 to-transparent" />
            </div>
          </motion.div>
        </div>
      </section>

      <div className="relative z-10 border-y border-white/10 bg-white/[0.025] py-4">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          className="flex w-max gap-8 whitespace-nowrap text-xs uppercase tracking-[0.25em] text-paper/42"
        >
          {[...Array(2)].map((_, index) => (
            <div key={index} className="flex gap-8">
              <span>WebGPU</span><span>WebRTC</span><span>WebCrypto</span><span>Next.js</span><span>Flutter</span><span>Secure Software Design</span><span>Applied ML</span><span>IndexedDB</span>
            </div>
          ))}
        </motion.div>
      </div>

      <section id="about" className="relative z-10 mx-auto max-w-7xl px-5 py-24 md:px-8">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} variants={fadeUp} transition={{ duration: 0.6 }} className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <SectionLabel>About</SectionLabel>
            <h2 className="font-display text-4xl leading-tight text-paper md:text-6xl">Engineering with research discipline.</h2>
          </div>
          <div className="space-y-8">
            <p className="text-xl leading-9 text-paper/76">
              I am a B.Tech Information Technology student at Bharati Vidyapeeth College of Engineering, Pune, with a CGPA of 9.1/10. I build full-stack web apps, cross-platform mobile apps, browser-native AI systems, privacy-focused software, and local-first architectures.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="border border-white/10 bg-white/[0.035] p-5">
                <CalendarDays className="mb-4 text-copper" size={20} />
                <p className="text-sm uppercase tracking-[0.18em] text-paper/45">Education</p>
                <p className="mt-3 font-semibold text-paper">B.Tech in Information Technology</p>
                <p className="mt-2 text-sm leading-6 text-paper/64">Bharati Vidyapeeth College of Engineering, Pune<br />Aug 2023 - May 2027</p>
              </div>
              <div className="border border-white/10 bg-white/[0.035] p-5">
                <BookOpenCheck className="mb-4 text-copper" size={20} />
                <p className="text-sm uppercase tracking-[0.18em] text-paper/45">Certifications</p>
                <p className="mt-3 text-sm leading-6 text-paper/70">NPTEL Database Management Systems, Government of India, 2024</p>
                <p className="mt-2 text-sm leading-6 text-paper/70">NPTEL Ethical Hacking, Government of India, 2024</p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <section id="projects" className="relative z-10 mx-auto max-w-7xl px-5 py-24 md:px-8">
        <SectionLabel>Projects</SectionLabel>
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="max-w-3xl font-display text-4xl leading-tight text-paper md:text-6xl">Systems that combine product polish with deep technical surfaces.</h2>
          <a href="https://github.com/PranavSinghRawat/Portfolio" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-signal">
            GitHub Profile <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="grid gap-5">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <MagneticCard key={project.title} className="rounded-none">
                <div className="grid gap-7 lg:grid-cols-[0.62fr_1fr]">
                  <div>
                    <div className="mb-5 flex items-center justify-between">
                      <Icon className="text-signal" size={26} />
                      <span className="font-display text-5xl text-paper/12">0{index + 1}</span>
                    </div>
                    <p className="text-xs uppercase tracking-[0.22em] text-copper">{project.eyebrow}</p>
                    <h3 className="mt-4 text-2xl font-semibold leading-tight text-paper md:text-3xl">{project.title}</h3>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span key={tech} className="border border-white/10 bg-ink/40 px-2.5 py-1 text-xs text-paper/66">{tech}</span>
                      ))}
                    </div>
                  </div>
                  <ul className="grid content-start gap-3 text-sm leading-6 text-paper/70 md:text-base md:leading-7">
                    {project.points.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span className="mt-3 h-px w-5 shrink-0 bg-signal/70" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </MagneticCard>
            );
          })}
        </div>
      </section>

      <section id="research" className="relative z-10 border-y border-white/10 bg-paper text-ink">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-24 md:px-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <div className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-graphite/55">
              <span className="h-px w-9 bg-copper" />
              Research / Technical Focus
            </div>
            <h2 className="font-display text-4xl leading-tight md:text-6xl">Browser-native intelligence, designed with restraint.</h2>
          </div>
          <div className="grid gap-4">
            {focusAreas.map((area) => {
              const Icon = area.icon;
              return (
                <div key={area.title} className="grid gap-4 border border-ink/10 bg-ink/[0.035] p-5 sm:grid-cols-[44px_1fr]">
                  <div className="grid h-11 w-11 place-items-center bg-ink text-signal">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">{area.title}</h3>
                    <p className="mt-2 leading-7 text-ink/68">{area.copy}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="experience" className="relative z-10 mx-auto max-w-7xl px-5 py-24 md:px-8">
        <SectionLabel>Experience</SectionLabel>
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <h2 className="font-display text-4xl leading-tight text-paper md:text-6xl">Leadership that shows up in execution.</h2>
          <div className="border-l border-white/12 pl-6">
            <p className="text-sm uppercase tracking-[0.2em] text-copper">2023 - 2025</p>
            <h3 className="mt-3 text-2xl font-semibold text-paper">Event Manager, Student Council</h3>
            <p className="mt-2 text-paper/58">Bharati Vidyapeeth College of Engineering</p>
            <ul className="mt-6 grid gap-3 text-paper/70">
              <li>Organized 10+ technical and cultural events.</li>
              <li>Coordinated volunteer teams and logistics for 200+ attendees.</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="skills" className="relative z-10 mx-auto max-w-7xl px-5 py-24 md:px-8">
        <SectionLabel>Skills</SectionLabel>
        <div className="grid gap-6 lg:grid-cols-[0.72fr_1.28fr]">
          <h2 className="font-display text-4xl leading-tight text-paper md:text-6xl">Practical stack, broad enough for serious prototypes.</h2>
          <div className="grid gap-3">
            {skillGroups.map(([group, ...items]) => (
              <div key={group} className="border border-white/10 bg-white/[0.03] p-5">
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-mineral">{group}</h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span key={item} className="bg-paper/[0.07] px-3 py-1.5 text-sm text-paper/78">{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="resume" className="relative z-10 mx-auto max-w-7xl px-5 py-24 md:px-8">
        <div className="grid gap-6 border border-white/12 bg-white/[0.035] p-6 md:grid-cols-[1fr_auto] md:items-center md:p-8">
          <div>
            <SectionLabel>Resume</SectionLabel>
            <h2 className="font-display text-4xl text-paper md:text-5xl">Resume PDF placeholder</h2>
            <p className="mt-4 max-w-2xl leading-7 text-paper/68">
              Add a resume PDF to the project later, then wire this button to the file. For now, this section keeps the portfolio honest without pretending a document exists.
            </p>
          </div>
          <button className="inline-flex h-12 items-center justify-center gap-2 border border-white/14 px-5 text-sm font-semibold text-paper/55" disabled>
            <Download size={17} />
            PDF not added yet
          </button>
        </div>
      </section>

      <section id="contact" className="relative z-10 mx-auto max-w-7xl px-5 pb-20 pt-12 md:px-8">
        <div className="border-t border-white/12 pt-12">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <SectionLabel>Contact</SectionLabel>
              <h2 className="max-w-4xl font-display text-5xl leading-tight text-paper md:text-7xl">Open to serious AI, full-stack, and research-driven product work.</h2>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <a href="mailto:pranavrawat0514@gmail.com" className="inline-flex h-12 items-center justify-center gap-2 bg-paper px-5 text-sm font-semibold text-ink transition hover:bg-signal">
                <Mail size={17} />
                Email
              </a>
              <a href="https://www.linkedin.com/in/pranav-singh-rawat-53abba299/" target="_blank" rel="noreferrer" className="inline-flex h-12 items-center justify-center gap-2 border border-white/14 px-5 text-sm font-semibold text-paper/82 transition hover:border-signal/40 hover:text-paper">
                <Linkedin size={17} />
                LinkedIn
              </a>
              <a href="https://github.com/PranavSinghRawat/Portfolio" target="_blank" rel="noreferrer" className="inline-flex h-12 items-center justify-center gap-2 border border-white/14 px-5 text-sm font-semibold text-paper/82 transition hover:border-signal/40 hover:text-paper">
                <Github size={17} />
                GitHub
              </a>
            </div>
          </div>
          <div className="mt-16 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-sm text-paper/42 md:flex-row">
            <p>© {currentYear} Pranav Anand Singh Rawat</p>
            <p>Pune, Maharashtra, India</p>
          </div>
        </div>
      </section>
    </main>
  );
}
