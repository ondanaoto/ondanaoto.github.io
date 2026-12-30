export interface Identity {
  name: string;
  nameEn: string;
  tagline: string;
  summary: string;
}

export interface ProfileItem {
  label: string;
  value: string;
}

export type Point = string | { text: string; items: string[] };

export interface ValueGroup {
  title: string;
  items: Point[];
}

export interface ExperienceRole {
  title: string;
  period?: string;
  role?: string;
  summary: string;
  links?: { label: string; href: string }[];
  highlights?: string[];
  values?: ValueGroup[];
  publications?: string[];
}

export interface Book {
  author: string;
  title: string;
  edition?: string;
  series?: string;
  publisher: string;
  year: number;
}

export interface ShelfBook extends Book {
  subtitle?: string;
  translation?: string;
  isbn: string;
  obi?: string;
  cover?: string;
}

export interface Bookshelf {
  amazonTag: string;
  books: ShelfBook[];
}

export interface ExperienceEntry {
  date: string;
  org: string;
  note: string;
  current?: boolean;
  collapseDetails?: boolean;
  roles?: ExperienceRole[];
  books?: Book[];
}

export interface PublicationVenue {
  label: string;
  href: string;
}

export interface PublicationEntry {
  title: string;
  venues: PublicationVenue[];
}

export interface Certification {
  name: string;
  year: number;
}

export interface Skills {
  languages: string[];
  infra: string[];
  certifications: Certification[];
}

export interface SocialLink {
  label: string;
  href: string;
  primary?: boolean;
}

export interface About {
  profile: ProfileItem[];
  interests: string[];
  values: ValueGroup[];
}

export interface Project {
  name: string;
  url: string;
  image: string;
  imageAlt: string;
  summary: string;
  purpose: string;
  craft: string[];
  lessons: string[];
}
