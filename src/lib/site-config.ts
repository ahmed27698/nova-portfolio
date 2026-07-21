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
  url?: string;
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
    url: "https://gym-fitness-vert.vercel.app/",
  },
  {
    slug: "asawer-law-office",
    name: "Asawer Law Office",
    category: "Law Firm Website",
    summary:
      "A bilingual law firm website with practice area pages, attorney profiles, and online consultation booking.",
    description:
      "Built for a UAE-based law office, this site presents practice areas, including civil litigation, arbitration, commercial law, and real estate law, alongside attorney credentials and a streamlined consultation booking flow. Fully bilingual in Arabic and English with right-to-left layout support.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "i18n (AR/EN)"],
    highlights: [
      "Full Arabic (RTL) and English bilingual experience",
      "Online consultation booking system",
      "Dedicated pages for practice areas, team, and legal articles",
    ],
    url: "https://asawer-law-office.vercel.app/",
  },
  {
    slug: "marbella-home",
    name: "Marbella Home",
    category: "E-Commerce Platform",
    summary:
      "A furniture and home goods marketplace with category browsing, financing options, and bilingual support.",
    description:
      "Marbella Home is an e-commerce storefront for furniture and home goods, built with category browsing, curated collections, and seasonal promotions. It supports installment financing options and a fully localized Arabic/English shopping experience.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "i18n (AR/EN)"],
    highlights: [
      "Category browsing with trending and best-seller collections",
      "Installment financing and promotional pricing",
      "Bilingual Arabic/English storefront",
    ],
    url: "https://marbella-home-one.vercel.app/en",
  },
  {
    slug: "pizzeria",
    name: "Pizzeria",
    category: "Restaurant Website",
    summary:
      "A pizza delivery site with an interactive pizza builder, loyalty rewards, and live order tracking.",
    description:
      "Pizzeria is a full-featured restaurant ordering site built around an interactive pizza customizer, a tiered loyalty rewards program, and real-time delivery tracking. Menu browsing, catering requests, and order history round out the experience.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    highlights: [
      "Interactive pizza builder with topping and size customization",
      "Tiered loyalty rewards program",
      "Real-time order tracking",
    ],
    url: "https://pizzeria-ten-phi.vercel.app/",
  },
  {
    slug: "estaein",
    name: "Estaein",
    category: "Real Estate Platform",
    summary:
      "A property listings platform for browsing apartments and villas with a dark, modern interface.",
    description:
      "Estaein is a real estate listings platform for browsing apartments, villas, and rental properties. Built as a single-page application with a dark, brand-forward interface for a fast, modern property search experience.",
    stack: ["Angular", "TypeScript", "Tailwind CSS"],
    highlights: [
      "Property listing and search experience",
      "Apartment and villa rental categories",
      "Dark, modern single-page application interface",
    ],
    url: "https://estaein-five.vercel.app/",
  },
  {
    slug: "maison-doree",
    name: "Maison Dorée",
    category: "Bakery Website",
    summary:
      "An artisan bakery site showcasing handcrafted breads and pastries with online same-day ordering.",
    description:
      "Maison Dorée is a storefront for an artisan bakery, presenting handcrafted sourdoughs, cakes, and pastries with a refined, editorial-style design. Built for online ordering with same-day delivery.",
    stack: ["Vue", "Vite", "TypeScript"],
    highlights: [
      "Online ordering with same-day delivery",
      "Editorial-style product presentation",
      "Refined typography-driven design",
    ],
    url: "https://bakery-luxe.vercel.app/",
  },
  {
    slug: "nexmart",
    name: "NexMart",
    category: "E-Commerce Marketplace",
    summary:
      "A general-merchandise marketplace spanning electronics, gaming, fashion, and more, with flash sales and order tracking.",
    description:
      "NexMart is a large-scale e-commerce marketplace covering electronics, gaming, fashion, books, and home goods. It's built around fast browsing, flash sale promotions, secure checkout, and real-time package tracking.",
    stack: ["SvelteKit", "TypeScript", "Tailwind CSS"],
    highlights: [
      "Multi-category catalog with flash sales",
      "Secure checkout and order tracking",
      "Fast, SvelteKit-powered browsing experience",
    ],
    url: "https://nexmart-production-7b36.up.railway.app/",
  },
  {
    slug: "travelai",
    name: "TravelAI",
    category: "AI Travel Platform",
    summary:
      "An AI-powered travel planning platform for booking flights and hotels and generating personalized itineraries.",
    description:
      "TravelAI lets travelers browse destinations, book flights and hotels, and generate a personalized itinerary through an AI trip-planning assistant. It supports seven languages and a premium subscription tier for advanced planning features.",
    stack: ["React", "TypeScript", "AI Integration"],
    highlights: [
      "AI-powered itinerary generation",
      "Flight, hotel, and activity booking flows",
      "Seven-language support with premium subscription tier",
    ],
    url: "https://travelai-production-feef.up.railway.app/",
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
      "Fast, modern websites built with Next.js, Nuxt, and other modern frameworks, designed to look great and load instantly.",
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
