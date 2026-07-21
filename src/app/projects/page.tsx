import Link from "next/link";
import type { Metadata } from "next";
import { projects } from "@/lib/site-config";
import Reveal from "@/components/reveal";
import HoverLift from "@/components/hover-lift";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "A selection of websites, e-commerce platforms, and web applications built by Nova Digital.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <div className="text-center">
            <h1 className="text-4xl font-extrabold tracking-tight">
              Our <span className="gradient-text">Projects</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-foreground/70">
              A look at what we&apos;ve built for our clients.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={(index % 2) * 100}>
              <HoverLift className="h-full">
                <div className="group h-full rounded-2xl border border-black/10 p-8 transition-colors duration-300 hover:border-accent/50 hover:shadow-lg hover:shadow-accent/5 dark:border-white/10">
                  <p className="text-xs font-semibold uppercase tracking-wide text-accent">
                    {project.category}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold">{project.name}</h2>
                  <p className="mt-3 text-sm text-foreground/70">
                    {project.summary}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-black/5 px-3 py-1 text-xs font-medium text-foreground/70 dark:bg-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="mt-5 flex items-center gap-5">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-block text-sm font-medium text-foreground/70 transition-transform hover:translate-x-1 hover:text-foreground"
                    >
                      View project →
                    </Link>
                    {project.url && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block text-sm font-medium gradient-text transition-transform hover:translate-x-1"
                      >
                        Visit live site ↗
                      </a>
                    )}
                  </div>
                </div>
              </HoverLift>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
