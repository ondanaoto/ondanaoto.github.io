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
