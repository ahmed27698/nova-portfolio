import Link from "next/link";
import type { Metadata } from "next";
import { projects } from "@/lib/site-config";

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
        <div className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight">
            Our <span className="gradient-text">Projects</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-foreground/70">
            A look at what we&apos;ve built for our clients.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group rounded-2xl border border-black/10 p-8 transition-colors hover:border-accent/50 dark:border-white/10"
            >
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
              <span className="mt-5 inline-block text-sm font-medium text-foreground/70 group-hover:text-foreground">
                View project →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
