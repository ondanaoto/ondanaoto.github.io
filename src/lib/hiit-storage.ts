import type { HiitTemplate, HiitTimeField, TimeUnit } from "@/types";
import { presetTemplates } from "@/data/hiit";

const TEMPLATES_KEY = "hiit-templates";
const LAST_USED_KEY = "hiit-last-used";

export type DisplayUnits = Partial<Record<HiitTimeField, TimeUnit>>;

interface LastUsedData {
  params: HiitParams;
  units?: DisplayUnits;
}

export type HiitParams = Omit<
  HiitTemplate,
  "id" | "name" | "isPreset" | "units"
>;

export function loadTemplates(): HiitTemplate[] {
  const stored = localStorage.getItem(TEMPLATES_KEY);
  if (!stored) return [...presetTemplates];
  try {
    const userTemplates: HiitTemplate[] = JSON.parse(stored);
    return [...presetTemplates, ...userTemplates];
  } catch {
    return [...presetTemplates];
  }
}

function saveUserTemplates(templates: HiitTemplate[]): void {
  const userOnly = templates.filter((t) => !t.isPreset);
  localStorage.setItem(TEMPLATES_KEY, JSON.stringify(userOnly));
}

export function generateName(templates: HiitTemplate[]): string {
  const existing = new Set(templates.map((t) => t.name));
  let i = 1;
  while (existing.has(`HIIT${i}`)) i++;
  return `HIIT${i}`;
}

export function createTemplate(
  templates: HiitTemplate[],
  params: HiitParams,
  name?: string,
): HiitTemplate[] {
  const newTemplate: HiitTemplate = {
    ...params,
    id: crypto.randomUUID(),
    name: name || generateName(templates),
  };
  const updated = [...templates, newTemplate];
  saveUserTemplates(updated);
  return updated;
}

export function updateTemplate(
  templates: HiitTemplate[],
  id: string,
  params: Partial<HiitParams & { name: string }>,
): HiitTemplate[] {
  const updated = templates.map((t) => (t.id === id ? { ...t, ...params } : t));
  saveUserTemplates(updated);
  return updated;
}

export function deleteTemplate(
  templates: HiitTemplate[],
  id: string,
): HiitTemplate[] {
  const updated = templates.filter((t) => t.id !== id || t.isPreset);
  saveUserTemplates(updated);
  return updated;
}

export function saveLastUsed(params: HiitParams, units?: DisplayUnits): void {
  const data: LastUsedData = { params, units };
  localStorage.setItem(LAST_USED_KEY, JSON.stringify(data));
}

export function loadLastUsed(): LastUsedData | null {
  const stored = localStorage.getItem(LAST_USED_KEY);
  if (!stored) return null;
  try {
    const parsed = JSON.parse(stored);
    // Migrate from old format (plain params object)
    if (parsed && !("params" in parsed)) {
      return { params: parsed };
    }
    return parsed;
  } catch {
    return null;
  }
}
