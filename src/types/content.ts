export interface Identity {
  name: string;
  nameEn: string;
  tagline: string;
  summary: string;
}

export type CurrentRolePoint = string | { text: string; items: string[] };

export interface CurrentRoleSection {
  title: string;
  body: string[];
  points?: { label: string; items: CurrentRolePoint[] };
}

export interface CurrentRole {
  role: string;
  organization: string;
  since: string;
  sections: CurrentRoleSection[];
}

export interface ExperienceEntry {
  date: string;
  org: string;
  note: string;
}

export interface PublicationVenue {
  label: string;
  href: string;
}

export interface PublicationEntry {
  title: string;
  venues: PublicationVenue[];
}

export interface Skills {
  languages: string[];
  infra: string[];
}

export interface SocialLink {
  label: string;
  href: string;
  primary?: boolean;
}

export interface About {
  profile: { label: string; value: string }[];
  values: { title: string; items: string[] }[];
  interests: string[];
}
