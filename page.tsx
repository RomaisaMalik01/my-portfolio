import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-20 space-y-24">
      {/* Hero Section */}
      <section className="space-y-6">
        <div className="inline-block rounded-full border border-neutral-800 bg-neutral-900 px-3 py-1 text-xs text-neutral-400">
          Available for work
        </div>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Hi, I&apos;m {PORTFOLIO.name}.
        </h1>
        <p className="text-lg text-neutral-400 leading-relaxed max-w-xl">
          {PORTFOLIO.tagline}
        </p>
        <div className="flex items-center gap-4 pt-2">
          <a
            href={`mailto:${PORTFOLIO.email}`}
            className="inline-flex items-center gap-2 rounded-lg bg-neutral-100 px-4 py-2 text-sm font-medium text-neutral-950 hover:bg-neutral-300 transition"
          >
            <Mail className="h-4 w-4" />
            Contact Me
          </a>
          <a
            href={PORTFOLIO.github}
            target="_blank"
            rel="noreferrer"
            className="p-2 text-neutral-400 hover:text-neutral-100 transition"
            aria-label="GitHub"
          >
            <Github className="h-5 w-5" />
          </a>
          <a
            href={PORTFOLIO.linkedin}
            target="_blank"
            rel="noreferrer"
            className="p-2 text-neutral-400 hover:text-neutral-100 transition"
            aria-label="LinkedIn"
          >
            <Linkedin className="h-5 w-5" />
          </a>
        </div>
      </section>

      {/* Skills Section */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold tracking-tight">Skills</h2>
        <div className="flex flex-wrap gap-2">
          {PORTFOLIO.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-md border border-neutral-800 bg-neutral-900/60 px-3 py-1.5 text-sm text-neutral-300"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section className="space-y-6">
        <h2 className="text-xl font-semibold tracking-tight">Selected Projects</h2>
        <div className="grid gap-4">
          {PORTFOLIO.projects.map((project) => (
            <a
              key={project.title}
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="group rounded-xl border border-neutral-800 bg-neutral-900/40 p-5 hover:border-neutral-600 transition"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-medium text-neutral-100 group-hover:text-white">
                  {project.title}
                </h3>
                <ArrowUpRight className="h-4 w-4 text-neutral-500 group-hover:text-neutral-100 transition" />
              </div>
              <p className="mt-2 text-sm text-neutral-400 leading-relaxed">
                {project.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs text-neutral-500 font-mono"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-neutral-900 pt-8 text-sm text-neutral-500">
        © {new Date().getFullYear()} {PORTFOLIO.name}. Built with Next.js &amp; Tailwind CSS.
      </footer>
    </main>
  );
}
