export const classes = [
  { id: 5, icon: "🌟", title: "Class 5" },
  { id: 6, icon: "🔥", title: "Class 6" },
  { id: 7, icon: "⚡", title: "Class 7" },
  { id: 8, icon: "🚀", title: "Class 8" },
  { id: 9, icon: "💎", title: "Class 9" },
  { id: 10, icon: "🏆", title: "Class 10" },
];

export type Subject = {
  id: string;
  name: string;
  icon: string;
  description: string;
  available: boolean;
};

export const subjects: Subject[] = [
  { id: "science", name: "Science", icon: "🔬", description: "Explore the wonders of the natural world through comics!", available: true },
  { id: "maths", name: "Maths", icon: "🧮", description: "Numbers and equations made fun and easy!", available: false },
  { id: "english", name: "English", icon: "📖", description: "Master the language of stories and expression!", available: false },
  { id: "history", name: "History", icon: "🏛️", description: "Travel through time and discover ancient secrets!", available: false },
  { id: "geography", name: "Geography", icon: "🌍", description: "Explore our amazing planet and its wonders!", available: false },
];

export type Chapter = {
  number: number;
  title: string;
  description: string;
  pdf?: string;
};

export const scienceChapters: Chapter[] = [
  {
    number: 1,
    title: "The Living World",
    description: "Discover the amazing diversity of life on Earth! From tiny microbes to giant whales, learn how life thrives everywhere.",
    pdf: "/comics/chapter-1.pdf",
  },
  {
    number: 2,
    title: "Matter & Energy",
    description: "Unravel the secrets of atoms, molecules, and the forces that shape our universe in vibrant comic form.",
  },
  {
    number: 3,
    title: "Our Environment",
    description: "Learn how ecosystems work and why protecting our planet matters now more than ever.",
  },
];

export function getSubject(id: string) {
  return subjects.find((s) => s.id === id);
}

export function getChapter(num: number) {
  return scienceChapters.find((c) => c.number === num);
}
