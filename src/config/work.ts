/** Project disciplines driving the filter bar on the work index. */
export const disciplines = {
  fullstack: { label: "Full-Stack" },
  frontend: { label: "Frontend" },
  ecommerce: { label: "E-Commerce" },
  api: { label: "APIs & Backend" },
  performance: { label: "Performance & SEO" },
} as const;

export type Discipline = keyof typeof disciplines;
export const disciplineKeys = Object.keys(disciplines) as [Discipline, ...Discipline[]];
