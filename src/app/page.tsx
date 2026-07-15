import Link from "next/link";
import type { Metadata } from "next";
import { projects, services, siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Nova Digital — Web Development Agency",
  description:
    "Nova Digital designs and builds fast, modern websites, e-commerce platforms, and full-stack web applications for businesses worldwide.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden px-6 pb-20 pt-24 md:pt-32">
        <div
          className="pointer-events-none absolute inset-0 -z-10 opacity-30"
          style={{
            background:
              "radial-gradient(600px circle at 50% 0%, var(--accent), transparent 60%)",
          }}
        />
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-4 inline-block rounded-full border border-black/10 px-4 py-1 text-xs font-medium text-foreground/60 dark:border-white/10">
            Web Development Agency
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
            We build <span className="gradient-text">fast, modern</span>{" "}
            websites that grow your business
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-foreground/70">
            {siteConfig.name} designs and builds custom websites, e-commerce
            platforms, and full-stack web applications — engineered for
            speed, built to convert.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="gradient-bg rounded-full px-8 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              Start a Project
            </Link>
            <Link
              href="/projects"
              className="rounded-full border border-black/15 px-8 py-3 text-sm font-semibold transition-colors hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/5"
            >
              View Our Work
            </Link>
          </div>
        </div>
      </section>

      {/* Services preview */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">
                What we do
              </h2>
              <p className="mt-2 text-foreground/60">
                End-to-end web development, from first line of code to launch.
              </p>
            </div>
            <Link
              href="/services"
              className="hidden shrink-0 text-sm font-semibold gradient-text md:block"
            >
              All services →
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <div
                key={service.slug}
                className="rounded-2xl border border-black/10 p-6 transition-colors hover:border-accent/50 dark:border-white/10"
              >
                <h3 className="font-semibold">{service.name}</h3>
                <p className="mt-2 text-sm text-foreground/60">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects preview */}
      <section className="bg-black/[0.02] px-6 py-20 dark:bg-white/[0.02]">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">
                Recent work
              </h2>
              <p className="mt-2 text-foreground/60">
                A few projects our team has shipped.
              </p>
            </div>
            <Link
              href="/projects"
              className="hidden shrink-0 text-sm font-semibold gradient-text md:block"
            >
              All projects →
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {projects.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group rounded-2xl border border-black/10 p-6 transition-colors hover:border-accent/50 dark:border-white/10"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-accent">
                  {project.category}
                </p>
                <h3 className="mt-2 text-lg font-semibold">{project.name}</h3>
                <p className="mt-2 text-sm text-foreground/60">
                  {project.summary}
                </p>
                <span className="mt-4 inline-block text-sm font-medium text-foreground/70 group-hover:text-foreground">
                  View project →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* About / why us */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold tracking-tight">
            Why businesses choose {siteConfig.shortName}
          </h2>
          <div className="mt-10 grid gap-8 text-left sm:grid-cols-3">
            <div>
              <p className="text-2xl font-bold gradient-text">Fast</p>
              <p className="mt-2 text-sm text-foreground/60">
                Modern frameworks and clean architecture mean quicker
                delivery without cutting corners.
              </p>
            </div>
            <div>
              <p className="text-2xl font-bold gradient-text">SEO-first</p>
              <p className="mt-2 text-sm text-foreground/60">
                Every site is built to be found — structured data, fast load
                times, and clean markup by default.
              </p>
            </div>
            <div>
              <p className="text-2xl font-bold gradient-text">Full-stack</p>
              <p className="mt-2 text-sm text-foreground/60">
                From front-end design to databases, auth, and admin panels —
                we handle the entire build.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-24">
        <div className="gradient-bg mx-auto max-w-4xl rounded-3xl px-8 py-14 text-center text-white">
          <h2 className="text-3xl font-bold tracking-tight">
            Ready to start your project?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-white/90">
            Tell us about your business and we&apos;ll get back to you with a
            plan and a quote — no obligation.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded-full bg-white px-8 py-3 text-sm font-semibold text-black transition-opacity hover:opacity-90"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}
