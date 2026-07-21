import Link from "next/link";
import type { Metadata } from "next";
import { services } from "@/lib/site-config";
import Reveal from "@/components/reveal";
import HoverLift from "@/components/hover-lift";
import MotionButton from "@/components/motion-button";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Custom web development, e-commerce solutions, full-stack web applications, and AI chatbot integration, built for businesses that want to grow online.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <div className="text-center">
            <h1 className="text-4xl font-extrabold tracking-tight">
              Our <span className="gradient-text">Services</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-foreground/70">
              Everything you need to launch and grow online, handled by one
              team from start to finish.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-8 sm:grid-cols-2">
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={(index % 2) * 100}>
              <HoverLift className="h-full">
                <div className="h-full rounded-2xl border border-black/10 p-8 transition-colors duration-300 hover:border-accent/50 hover:shadow-lg hover:shadow-accent/5 dark:border-white/10">
                  <h2 className="text-xl font-bold">{service.name}</h2>
                  <p className="mt-3 text-sm text-foreground/70">
                    {service.description}
                  </p>
                  <ul className="mt-5 space-y-2">
                    {service.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2 text-sm text-foreground/70"
                      >
                        <span className="mt-1 text-accent">•</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </HoverLift>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-16 text-center">
            <MotionButton>
              <Link
                href="/contact"
                className="gradient-bg block rounded-full px-8 py-3 text-sm font-semibold text-white transition-colors hover:opacity-90 hover:shadow-lg hover:shadow-accent/20"
              >
                Discuss Your Project
              </Link>
            </MotionButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
