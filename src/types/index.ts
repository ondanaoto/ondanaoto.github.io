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
  socialLinks: SocialLink[];
}

export type HiitPhase =
  | "initialDelay"
  | "work"
  | "workRest"
  | "moduleRest"
  | "finished";

export type TimeUnit = "s" | "m" | "h";

export type HiitTimeField = "initialDelay" | "work" | "workRest" | "moduleRest";

export interface HiitTemplate {
  id: string;
  name: string;
  initialDelay: number;
  work: number;
  workRest: number;
  workRepeat: number;
  moduleRest: number;
  moduleRepeat: number;
  isPreset?: boolean;
  units?: Partial<Record<HiitTimeField, TimeUnit>>;
}
