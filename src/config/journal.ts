export const journalCategories = {
  process: {
    label: "Process",
    description: "How web projects move smoothly from kickoff to a stress-free launch.",
  },
  craft: {
    label: "Engineering",
    description: "Practical tips on web speed, SEO, React, TypeScript, and clean architecture.",
  },
  studio: {
    label: "Notes",
    description: "Lessons learned from shipping real products and working independently.",
  },
} as const;

export type JournalCategory = keyof typeof journalCategories;
export const journalCategoryKeys = Object.keys(journalCategories) as [
  JournalCategory,
  ...JournalCategory[],
];

/** Entries per page on the journal and its category pages. */
export const journalPageSize = 9;
