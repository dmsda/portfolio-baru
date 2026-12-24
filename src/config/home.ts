/** Homepage copy. */
export const hero = {
  lines: ["Websites built", "to load fast", "and win clicks."],
  /** The line that ends in the capsule of cycling project covers. */
  capsuleLine: 1,
  intro:
    "Hi, I’m Dimas Aditya — an independent full-stack web developer helping founders and teams launch crisp, SEO-ready websites, web apps, and Cloudflare-powered storefronts.",
};

export const selectedWork = {
  title: "Featured projects",
  /** How many featured projects the homepage shows. */
  limit: 5,
};

/** The paragraph that lights up word by word as it scrolls past. */
export const manifesto = {
  /** Read out by screen readers; the section has no visible heading. */
  label: "About Dimas Aditya",
  text: "A great-looking site means very little if visitors bounce before it loads. I build clean, search-friendly web experiences that feel effortless on every phone, turn traffic into leads, and stay easy for your team to update long after launch.",
  link: { label: "More about me", href: "/studio/" },
};

export const servicesBlock = {
  title: "How I can help",
  link: { label: "Explore services", href: "/services/" },
};

export const figures = [
  { value: 6, suffix: "+", label: "Years building for the web" },
  { value: 38, suffix: "+", label: "Sites & apps shipped" },
  { value: 98, suffix: "", label: "Avg. Lighthouse score" },
  { value: 24, suffix: "h", label: "Typical reply time" },
];

export const testimonial = {
  quote:
    "Dimas rebuilt our dashboard and cut load times from four seconds to under one. Our team could finally ship new features without fighting messy code.",
  name: "Raka Pratama",
  role: "Head of Product, Karsa Pay (sample client)",
};

export const journalBlock = {
  title: "Helpful web notes",
  link: { label: "Read the journal", href: "/journal/" },
};
