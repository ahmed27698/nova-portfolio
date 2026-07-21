import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import MotionButton from "@/components/motion-button";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-background/80 backdrop-blur dark:border-white/10">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-lg font-bold tracking-tight">
          <span className="gradient-text">{siteConfig.shortName}</span>
          <span className="ml-1 text-foreground/80">Digital</span>
        </Link>
        <nav className="hidden gap-8 text-sm font-medium md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-foreground/70 transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <MotionButton>
          <Link
            href="/contact"
            className="gradient-bg block rounded-full px-5 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            Get a Quote
          </Link>
        </MotionButton>
      </div>
    </header>
  );
}
