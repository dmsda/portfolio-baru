import { services } from "@/config/services";

export const contact = {
  lead: "Tell me a bit about your website or app idea. I read every message myself and usually reply within one business day — friendly, direct, and zero pressure.",
  /** Options in the form come straight from the services config. */
  interests: services.map((service) => service.title),
  budgets: ["Under $2k", "$2k – $5k", "$5k – $12k", "$12k+"],
  timings: ["As soon as possible", "Within 1–3 months", "Later this year", "Just exploring ideas"],
  success: "Thanks for reaching out! I’ve got your message and will reply within one business day.",
};

export const faq = [
  {
    question: "How much does a website or web app usually cost?",
    answer:
      "Fast marketing sites and portfolio rebuilds typically start around $2,000, while custom full-stack apps and headless stores depend on features and integrations. After a short intro chat, I’ll send a clear fixed quote before any work begins.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "Marketing websites and speed/SEO tune-ups usually ship in 2 to 4 weeks. Full-stack web applications, design systems, and e-commerce builds take 6 to 12 weeks, with live preview links shared every week.",
  },
  {
    question: "Can you work alongside our designer or in-house devs?",
    answer:
      "Absolutely. I’m happy jumping into your GitHub workflow with clean pull requests, collaborating directly in Figma, and writing code your internal engineers will actually enjoy maintaining.",
  },
  {
    question: "Do you help with SEO and hosting on Cloudflare?",
    answer:
      "Yes — every build ships with clean semantic HTML, metadata, Open Graph cards, sitemap, robots.txt, and structured data by default. I love deploying on Cloudflare Pages or Workers for fast global edge speeds and low hosting costs, though AWS and Vercel work great too.",
  },
];
