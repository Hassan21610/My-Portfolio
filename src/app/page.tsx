import { ArrowRight, Download, Gauge, Mail, Terminal } from "lucide-react";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { AskHassanChat } from "@/components/AskHassanChat";
import { BikeRoute } from "@/components/BikeRoute";
import { Button } from "@/components/Button";
import { ContactSection } from "@/components/ContactSection";
import { EducationSection } from "@/components/EducationSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { Footer } from "@/components/Footer";
import { HeroCockpit } from "@/components/HeroCockpit";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SectionWrapper } from "@/components/SectionWrapper";
import { SkillsSection } from "@/components/SkillsSection";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-pitch text-soft">
      <AnimatedBackground />
      <BikeRoute />
      <Navbar />

      <section id="home" className="relative z-10 isolate flex min-h-screen items-center px-5 pb-16 pt-10 sm:px-8 lg:px-16">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
          <div>
            <div className="hud-line mb-6 pl-12 font-display text-sm font-bold uppercase tracking-[0.32em] text-lime">
              BLACKLINE GARAGE // AI BUILDER MODE
            </div>
            <h1 className="max-w-4xl font-display text-6xl font-bold uppercase leading-[0.86] tracking-normal text-soft sm:text-7xl lg:text-8xl">
              HASSAN KHAN
            </h1>
            <p className="mt-6 max-w-2xl text-balance text-lg leading-8 text-muted sm:text-xl">
              Computer Science student building AI-powered SaaS products, full-stack web apps,
              and practical automation systems. I combine prompt engineering, business thinking,
              and modern web development to take ideas from concept to working product.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button href="#projects">
                View Projects <ArrowRight size={18} />
              </Button>
              <Button href="mailto:hassann21610@gmail.com" variant="secondary">
                Contact Hassan <Mail size={18} />
              </Button>
              {/* Place Hassan-Khan-CV.pdf inside the public folder so this link resolves in production. */}
              <Button href="/Hassan-Khan-CV.pdf" variant="secondary">
                Download CV <Download size={18} />
              </Button>
            </div>
            <div className="mt-5 flex max-w-2xl flex-wrap gap-2">
              {["Computer Science Student", "AI SaaS Builder", "Prompt Engineering Intern", "Based in Sharjah, UAE"].map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-2 rounded-md border border-wine/25 bg-graphite/60 px-3 py-2 text-xs font-medium text-muted transition hover:border-wine/70 hover:text-soft"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-lime shadow-neon" />
                  {item}
                </span>
              ))}
            </div>
            <div className="mt-10 grid max-w-2xl grid-cols-3 gap-3">
              {[
                ["7+ GitHub Repos", "Public Builds"],
                ["5+ Technical Projects", "AI + Web Systems"],
                ["AI + SaaS Focus", "Builder Mode"],
              ].map(([value, label]) => (
                <div key={label} className="glass-panel rounded-lg p-4">
                  <div className="font-display text-2xl font-bold uppercase leading-tight text-lime sm:text-3xl">{value}</div>
                  <div className="mt-1 text-xs uppercase tracking-[0.2em] text-muted">{label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="glass-panel relative min-h-[520px] overflow-hidden rounded-lg p-6 shadow-wine sm:min-h-[560px] lg:aspect-square">
              <div className="absolute inset-0 garage-grid opacity-70" />
              <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-lime/20 shadow-neon" />
              <div className="absolute left-1/2 top-1/2 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full border border-soft/10" />
              <Gauge className="absolute right-8 top-8 text-lime/80" size={54} strokeWidth={1.3} />
              <div className="absolute inset-x-5 bottom-8 top-24 flex flex-col justify-end sm:inset-x-8 sm:bottom-10">
                <HeroCockpit />
                <div className="mb-5 mt-7 h-2 rounded-full bg-deep">
                  <div className="h-full w-4/5 rounded-full bg-lime shadow-neon" />
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-soft/10 pt-4 font-display text-sm uppercase tracking-[0.22em] text-muted">
                  <span>Build RPM</span>
                  <span className="text-lime">9200</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionWrapper id="about" eyebrow="Rider Profile" title="ENGINEERING THAT MIXES BUSINESS, AI, AND REAL PRODUCT THINKING.">
        <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="glass-panel rounded-lg p-6">
            <Terminal className="mb-5 text-lime" />
            <p className="text-lg leading-8 text-muted">
              Hassan Khan is a Computer Science student and AI product builder based in
              Sharjah, UAE. His work combines full-stack development, prompt engineering,
              sales experience, and practical business understanding. He builds SaaS-style
              products, AI workflows, healthcare interaction systems, and web platforms
              designed to solve real problems.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              ["AI Product Thinking", "Practical AI systems built around real workflows, not just demos."],
              ["Full-Stack Builds", "Modern web apps using Next.js, TypeScript, Tailwind CSS, Supabase, Clerk, and Vercel."],
              ["Business Edge", "Sales and client communication experience that helps turn technical ideas into useful products."],
              ["Clean Execution", "Focused on simple interfaces, responsive layouts, and production-ready structure."],
            ].map(([title, copy]) => (
              <div key={title} className="rounded-lg border border-soft/10 bg-graphite/55 p-5">
                <h3 className="font-display text-xl font-bold uppercase text-soft">{title}</h3>
                <p className="mt-3 leading-7 text-muted">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      <ProjectsSection />

      <SkillsSection />

      <ExperienceSection />

      <EducationSection />

      <ContactSection />

      <Footer />
      <AskHassanChat />
    </main>
  );
}
