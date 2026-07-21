import Link from "next/link";
import type { Metadata } from "next";
import { projects, services, siteConfig } from "@/lib/site-config";
import Reveal from "@/components/reveal";
import HoverLift from "@/components/hover-lift";
import MotionButton from "@/components/motion-button";

export const metadata: Metadata = {
  title: "Nova Digital | Web Development Agency",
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
          className="motion-safe:animate-float pointer-events-none absolute inset-0 -z-10 opacity-30"
          style={{
            background:
              "radial-gradient(600px circle at 50% 0%, var(--accent), transparent 60%)",
          }}
        />
        <div
          className="motion-safe:animate-float-slow pointer-events-none absolute inset-0 -z-10 opacity-20"
          style={{
            background:
              "radial-gradient(500px circle at 80% 20%, var(--accent-2), transparent 60%)",
          }}
        />
        <div className="mx-auto max-w-4xl text-center">
          <Reveal>
            <p className="mb-4 inline-block rounded-full border border-black/10 px-4 py-1 text-xs font-medium text-foreground/60 dark:border-white/10">
              Web Development Agency
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
              We build <span className="gradient-text">fast, modern</span>{" "}
              websites that grow your business
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-foreground/70">
              {siteConfig.name} designs and builds custom websites, e-commerce
              platforms, and full-stack web applications, engineered for
              speed and built to convert.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <MotionButton>
                <Link
                  href="/contact"
                  className="gradient-bg block rounded-full px-8 py-3 text-sm font-semibold text-white transition-colors hover:opacity-90 hover:shadow-lg hover:shadow-accent/20"
                >
                  Start a Project
                </Link>
              </MotionButton>
              <MotionButton>
                <Link
                  href="/projects"
                  className="block rounded-full border border-black/15 px-8 py-3 text-sm font-semibold transition-colors hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/5"
                >
                  View Our Work
                </Link>
              </MotionButton>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Services preview */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="mb-12 flex items-end justify-between gap-4">
              <div>
                <h2 className="text-3xl font-bold tracking-tight">
                  What we do
                </h2>
                <p className="mt-2 text-foreground/60">
                  End-to-end web development, from first line of code to
                  launch.
                </p>
              </div>
              <Link
                href="/services"
                className="hidden shrink-0 text-sm font-semibold gradient-text md:block"
              >
                All services →
              </Link>
            </div>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={index * 80}>
                <HoverLift className="h-full">
                  <div className="h-full rounded-2xl border border-black/10 p-6 transition-colors duration-300 hover:border-accent/50 hover:shadow-lg hover:shadow-accent/5 dark:border-white/10">
                    <h3 className="font-semibold">{service.name}</h3>
                    <p className="mt-2 text-sm text-foreground/60">
                      {service.description}
                    </p>
                  </div>
                </HoverLift>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Projects preview */}
      <section className="bg-black/[0.02] px-6 py-20 dark:bg-white/[0.02]">
        <div className="mx-auto max-w-6xl">
          <Reveal>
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
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {projects.slice(0, 6).map((project, index) => (
              <Reveal key={project.slug} delay={index * 80}>
                <HoverLift className="h-full">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="group block h-full rounded-2xl border border-black/10 p-6 transition-colors duration-300 hover:border-accent/50 hover:shadow-lg hover:shadow-accent/5 dark:border-white/10"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wide text-accent">
                      {project.category}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold">
                      {project.name}
                    </h3>
                    <p className="mt-2 text-sm text-foreground/60">
                      {project.summary}
                    </p>
                    <span className="mt-4 inline-block text-sm font-medium text-foreground/70 transition-transform group-hover:translate-x-1 group-hover:text-foreground">
                      View project →
                    </span>
                  </Link>
                </HoverLift>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* About / why us */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal>
            <h2 className="text-3xl font-bold tracking-tight">
              Why businesses choose {siteConfig.shortName}
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-8 text-left sm:grid-cols-3">
            {[
              {
                title: "Fast",
                copy: "Modern frameworks and clean architecture mean quicker delivery without cutting corners.",
              },
              {
                title: "SEO-first",
                copy: "Every site is built to be found: structured data, fast load times, and clean markup by default.",
              },
              {
                title: "Full-stack",
                copy: "From front-end design to databases, auth, and admin panels, we handle the entire build.",
              },
            ].map((item, index) => (
              <Reveal key={item.title} delay={index * 100}>
                <div>
                  <p className="text-2xl font-bold gradient-text">
                    {item.title}
                  </p>
                  <p className="mt-2 text-sm text-foreground/60">
                    {item.copy}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-24">
        <Reveal>
          <div className="gradient-bg-animated motion-safe:animate-gradient mx-auto max-w-4xl rounded-3xl px-8 py-14 text-center text-white">
            <h2 className="text-3xl font-bold tracking-tight">
              Ready to start your project?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-white/90">
              Tell us about your business and we&apos;ll get back to you with
              a plan and a quote. No obligation.
            </p>
            <MotionButton className="mt-8">
              <Link
                href="/contact"
                className="block rounded-full bg-white px-8 py-3 text-sm font-semibold text-black transition-colors hover:opacity-90 hover:shadow-lg"
              >
                Get in Touch
              </Link>
            </MotionButton>
          </div>
        </Reveal>
      </section>
    </>
  );
}
