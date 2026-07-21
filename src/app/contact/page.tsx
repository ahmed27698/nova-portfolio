import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import Reveal from "@/components/reveal";
import HoverLift from "@/components/hover-lift";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Nova Digital to discuss your website, e-commerce platform, or web application project.",
  alternates: { canonical: "/contact" },
};

const contactMethods = [
  {
    label: "WhatsApp",
    value: siteConfig.contact.phoneDisplay,
    href: siteConfig.contact.whatsapp,
  },
  {
    label: "Phone",
    value: siteConfig.contact.phoneDisplay,
    href: `tel:${siteConfig.contact.phone}`,
  },
  {
    label: "Email",
    value: siteConfig.contact.email,
    href: `mailto:${siteConfig.contact.email}`,
  },
  {
    label: "Facebook",
    value: "@novadigital",
    href: siteConfig.social.facebook,
  },
  {
    label: "Instagram",
    value: "@novadigital678",
    href: siteConfig.social.instagram,
  },
];

export default function ContactPage() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <h1 className="text-4xl font-extrabold tracking-tight">
            Let&apos;s <span className="gradient-text">talk</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-foreground/70">
            Tell us about your business and what you&apos;re looking to
            build. We typically reply within a day.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2">
          {contactMethods.map((method, index) => (
            <Reveal key={method.label} delay={index * 60}>
              <HoverLift>
                <a
                  href={method.href}
                  target={method.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    method.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="block rounded-2xl border border-black/10 p-6 text-left transition-colors hover:border-accent/50 dark:border-white/10"
                >
                  <p className="text-xs font-semibold uppercase tracking-wide text-accent">
                    {method.label}
                  </p>
                  <p className="mt-2 font-medium">{method.value}</p>
                </a>
              </HoverLift>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
