import { services } from "@/config/services";

export const siteConfig = {
  name: "Dimas Aditya",
  /** Full name used in the footer and legal notices. */
  legalName: "Dimas Aditya",
  tagline: "Full-Stack Web Developer",
  /** One-liner shown below the email in the footer. */
  summary:
    "Friendly independent web developer building fast, high-converting websites, React apps, and edge APIs for growing brands worldwide.",
  title: "Dimas Aditya — Full-Stack Web Developer for Fast, Modern Websites",
  description:
    "Hire Dimas Aditya, an independent full-stack web developer specializing in Astro, Next.js, React, TypeScript, e-commerce, and Cloudflare edge performance. Fast sites built to convert.",
  siteUrl: "https://dimasaditya.cv",
  language: "en",
  locale: "en_US",
  dateLocale: "en-US",
  socialImage: "/og-image.png",
  email: "hello@dimasaditya.cv",
  /** Primary call to action in the header, hero, and footer. */
  action: { label: "Start a project", href: "/contact/" },
  /** Line next to the green availability dot on the contact page. Leave empty to hide. */
  availability: "Booking freelance projects for Q1 2027",
  /** Contact form stays disabled until `enabled` is true and `action` is set. */
  contact: {
    enabled: false,
    action: "",
    method: "post",
  },
  studios: [
    {
      city: "Jakarta",
      address: ["Available worldwide (UTC+7)", "Jakarta, Indonesia"],
      phone: "+62 800 0000 0000",
      timeZone: "Asia/Jakarta",
    },
  ],
  socials: [
    { label: "GitHub", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "X", href: "#" },
    { label: "Instagram", href: "#" },
  ],
};

export interface NavLink {
  label: string;
  href: string;
}

export const navigation: NavLink[] = [
  { label: "Work", href: "/work/" },
  { label: "Services", href: "/services/" },
  { label: "About", href: "/studio/" },
  { label: "Journal", href: "/journal/" },
  { label: "Contact", href: "/contact/" },
];

export interface NavColumn {
  title: string;
  links: NavLink[];
}

export const footerNavigation: NavColumn[] = [
  {
    title: "Explore",
    links: [
      { label: "Work", href: "/work/" },
      { label: "About", href: "/studio/" },
      { label: "Journal", href: "/journal/" },
      { label: "Contact", href: "/contact/" },
    ],
  },
  {
    title: "Services",
    links: services.map((service) => ({ label: service.title, href: `/services/#${service.key}` })),
  },
];

/** Small links under the footer. */
export const legalNavigation: NavLink[] = [
  { label: "Privacy", href: "/legal/privacy/" },
  { label: "Terms", href: "/legal/terms/" },
];
