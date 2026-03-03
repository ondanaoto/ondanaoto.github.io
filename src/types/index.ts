export interface HistoryEntry {
  date: string;
  title: string;
  description: string;
}

export interface PublicationVenue {
  label: string;
  href: string;
}

export interface PublicationEntry {
  title: string;
  venues: PublicationVenue[];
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

export interface ProjectEntry {
  title: string;
  description: string;
  techStack: string[];
  links: { label: string; href: string }[];
}
