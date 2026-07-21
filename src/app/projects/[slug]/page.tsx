import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { projects } from "@/lib/site-config";
import Reveal from "@/components/reveal";
import MotionButton from "@/components/motion-button";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};

  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) notFound();

  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/projects"
          className="text-sm font-medium text-foreground/60 transition-transform hover:-translate-x-1 hover:text-foreground"
        >
          ← All projects
        </Link>

        <Reveal>
          <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-accent">
            {project.category}
          </p>
          <h1 className="mt-2 text-4xl font-extrabold tracking-tight">
            {project.name}
          </h1>
          <p className="mt-4 text-lg text-foreground/70">
            {project.description}
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-8 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-black/5 px-3 py-1 text-xs font-medium text-foreground/70 dark:bg-white/10"
              >
                {tech}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="mt-10">
            <h2 className="text-lg font-bold">Highlights</h2>
            <ul className="mt-4 space-y-2">
              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2 text-sm text-foreground/70"
                >
                  <span className="mt-1 text-accent">•</span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={200}>
          <div className="mt-14 flex flex-wrap items-center gap-4">
            <MotionButton>
              <Link
                href="/contact"
                className="gradient-bg block rounded-full px-8 py-3 text-sm font-semibold text-white transition-colors hover:opacity-90 hover:shadow-lg hover:shadow-accent/20"
              >
                Start a Similar Project
              </Link>
            </MotionButton>
            {project.url && (
              <MotionButton>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-full border border-black/15 px-8 py-3 text-sm font-semibold transition-colors hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/5"
                >
                  Visit Live Site ↗
                </a>
              </MotionButton>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
