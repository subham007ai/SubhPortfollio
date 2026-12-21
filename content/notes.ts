export const NOTE_CATEGORIES = [
  "Engineering",
  "AI & Technology",
  "Business & Finance",
  "Personal Experiences"
] as const;

export type NoteCategory = (typeof NOTE_CATEGORIES)[number];

export type Note = {
  slug: string;
  title: string;
  date: string;
  category: NoteCategory;
  dek: string;
  href?: string;
};

export const notes: Note[] = [
  // Add entries here as you publish — Written Notes on /journal organizes them automatically by category.
];
