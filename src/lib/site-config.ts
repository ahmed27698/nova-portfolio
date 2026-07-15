export const siteConfig = {
  name: "Nova Digital",
  shortName: "Nova",
  tagline: "We build fast, modern web experiences that grow your business",
  description:
    "Nova Digital is a web development agency crafting custom websites, e-commerce platforms, and full-stack web applications for businesses worldwide. Fast, modern, and built to convert.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  keywords: [
    "web development agency",
    "e-commerce development",
    "custom website development",
    "full-stack web development",
    "Next.js development agency",
    "business website design",
    "web app development",
    "Nova Digital",
  ],
  contact: {
    phone: "+201514137649",
    phoneDisplay: "+20 151 413 7649",
    whatsapp: "https://wa.me/201514137649",
    email: "ahmedsamir7685@gmail.com",
  },
  social: {
    facebook: "https://www.facebook.com/profile.php?id=61591529177285",
    instagram: "https://www.instagram.com/novadigital678/",
  },
  locale: "en_US",
} as const;

export type Project = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  description: string;
  stack: string[];
  highlights: string[];
};

export const projects: Project[] = [
  {
    slug: "shopsmart",
    name: "ShopSmart",
    category: "E-Commerce Platform",
    summary:
      "A full-featured e-commerce platform with an AI shopping assistant and a complete admin panel.",
    description:
      "ShopSmart is a custom e-commerce platform built from the ground up with secure authentication, order and inventory management, and an AI-powered chatbot that helps customers find products and get answers instantly. Every part of the storefront and admin experience was designed for real-world retail operations.",
    stack: ["Laravel", "MySQL", "Blade", "Gemini AI", "Breeze Auth"],
    highlights: [
      "Full admin dashboard for products, orders, and customers",
      "AI chatbot integration for customer support and product discovery",
      "Secure authentication and role-based access",
    ],
  },
  {
    slug: "apex-fitness",
    name: "APEX Fitness",
    category: "Business Website",
    summary:
      "A premium, animation-rich gym website with multi-language support and multiple visual themes.",
    description:
      "APEX Fitness is a high-end marketing website built for a fitness brand, featuring smooth scroll animations, six selectable visual themes, and full English/Arabic support. Built to make a strong first impression and convert visitors into members.",
    stack: ["Nuxt 3", "Vue", "GSAP", "Tailwind CSS", "i18n"],
    highlights: [
      "6 switchable themes for flexible branding",
      "Full internationalization (English/Arabic)",
      "Advanced GSAP scroll and entrance animations",
    ],
  },
  {
    slug: "ejaz",
    name: "Ejaz",
    category: "Learning Platform",
    summary:
      "A structured Quran learning platform with lessons, progress tracking, and a clean learning flow.",
    description:
      "Ejaz is a Quran learning platform designed around a clear, structured curriculum. Phase 1 focused on core lesson delivery and progress tracking, giving learners an easy way to move through material and see their improvement over time.",
    stack: ["React", "TypeScript"],
    highlights: [
      "Structured lesson and course progression system",
      "Progress tracking built in from day one",
      "Clean, distraction-free learning interface",
    ],
  },
];

export type Service = {
  slug: string;
  name: string;
  description: string;
  bullets: string[];
};

export const services: Service[] = [
  {
    slug: "web-development",
    name: "Custom Web Development",
    description:
      "Fast, modern websites built with Next.js, Nuxt, and other modern frameworks — designed to look great and load instantly.",
    bullets: [
      "Marketing sites, landing pages, and business websites",
      "SEO-first structure from day one",
      "Fully responsive across every device",
    ],
  },
  {
    slug: "ecommerce",
    name: "E-Commerce Solutions",
    description:
      "Complete online stores with admin dashboards, secure payments-ready architecture, and inventory management.",
    bullets: [
      "Custom storefronts and checkout flows",
      "Admin panels for products, orders, and customers",
      "Built to scale as your catalog grows",
    ],
  },
  {
    slug: "web-apps",
    name: "Full-Stack Web Applications",
    description:
      "Custom internal tools and customer-facing platforms with authentication, dashboards, and databases.",
    bullets: [
      "User authentication and role-based access",
      "Data dashboards and admin tools",
      "API integrations and third-party services",
    ],
  },
  {
    slug: "ai-integration",
    name: "AI Chatbot Integration",
    description:
      "AI-powered assistants embedded directly into your website to support customers and answer questions instantly.",
    bullets: [
      "Custom chatbot trained on your business",
      "Integrated directly into your existing site",
      "Available 24/7 to engage visitors",
    ],
  },
];
