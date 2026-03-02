export interface HistoryEntry {
  date: string;
  title: string;
  description: string;
}

export interface PublicationEntry {
  date: string;
  title: string;
  description: string;
  link: string;
  dateWidth?: string;
}

export interface ProjectEntry {
  title: string;
  description: string;
  link: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface ProfileData {
  name: string;
  title: string;
  description: string;
  socialLinks: SocialLink[];
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
}
