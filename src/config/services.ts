import type { Discipline } from "@/config/work";

export interface Service {
  /** Matches a discipline key so each service links to related work. */
  key: Discipline;
  title: string;
  /** One-line summary for the homepage list. */
  summary: string;
  /** Full description on the services page. */
  description: string;
  deliverables: string[];
  /** Project id whose cover previews beside this service. */
  project: string;
}

export const services: Service[] = [
  {
    key: "fullstack",
    title: "Full-Stack Web Apps",
    summary: "Custom web applications built from database schema to polished UI.",
    description:
      "Turn your product idea into a reliable, production-ready web app without agency overhead. Using TypeScript, React, Next.js, and PostgreSQL, I handle the architecture, backend logic, authentication, and frontend together so every piece fits cleanly and scales as you grow.",
    deliverables: [
      "Product architecture & database design",
      "Authentication & user roles",
      "Admin dashboards & internal tools",
      "Payment gateway integration",
      "Automated testing & QA",
      "Deployment & clear handoff docs",
    ],
    project: "karsa-pay",
  },
  {
    key: "frontend",
    title: "Frontend & Design Systems",
    summary: "Pixel-sharp interfaces and reusable components teams love to build with.",
    description:
      "Great design deserves equally crisp code. I translate Figma layouts into responsive, accessible React, Astro, and Tailwind components complete with design tokens, keyboard support, and smooth micro-interactions that work reliably across desktop and mobile.",
    deliverables: [
      "Figma to production code",
      "Reusable UI component libraries",
      "Design tokens & dark mode",
      "WCAG AA accessibility polish",
      "Interactive documentation",
    ],
    project: "kode-ui",
  },
  {
    key: "ecommerce",
    title: "E-Commerce & Booking Sites",
    summary: "Fast online stores and booking flows built to convert more visitors.",
    description:
      "Every extra second at checkout costs real sales. I build headless storefronts and seamless reservation flows that load fast on mobile networks, stay synced with real-time inventory, and connect smoothly with Stripe, Midtrans, and easy-to-edit CMS tools.",
    deliverables: [
      "Headless Astro & React storefronts",
      "Frictionless cart & checkout flows",
      "Stripe & Midtrans webhooks",
      "Real-time inventory & seat locking",
      "CMS setup & conversion tracking",
    ],
    project: "nusa-commerce",
  },
  {
    key: "api",
    title: "APIs & Backend Integration",
    summary: "Fast, well-documented REST & GraphQL APIs that keep your stack connected.",
    description:
      "Whether you need a fresh backend on Node.js and Cloudflare Workers or clean integrations between your site and third-party tools, I build secure endpoints with strict validation, smart caching, and clear error handling your future self will thank you for.",
    deliverables: [
      "REST & GraphQL API design",
      "Cloudflare Workers & Edge APIs",
      "Webhooks & background queues",
      "Database migrations & indexing",
      "OpenAPI documentation",
    ],
    project: "loka-booking",
  },
  {
    key: "performance",
    title: "Performance, SEO & Edge",
    summary: "Speed up slow websites, boost search visibility, and ship to Cloudflare.",
    description:
      "You don’t always need a full rebuild to win more organic traffic. I audit Core Web Vitals, trim bloated JavaScript, optimize images and technical SEO metadata, and deploy your site on Cloudflare’s global edge network so pages feel instant everywhere.",
    deliverables: [
      "Core Web Vitals optimization",
      "Bundle & media optimization",
      "Technical SEO & schema markup",
      "Edge caching & CDN tuning",
      "Zero-downtime Cloudflare migration",
    ],
    project: "ruang-data",
  },
];
