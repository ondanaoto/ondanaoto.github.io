import { HiitTemplate } from "@/types";

export const presetTemplates: HiitTemplate[] = [
  {
    id: "preset-b",
    name: "20s×4, 4Bar",
    initialDelay: 5,
    work: 20,
    workRest: 10,
    workRepeat: 4,
    moduleRest: 60,
    moduleRepeat: 4,
    isPreset: true,
  },
  {
    id: "preset-a",
    name: "45s×4, 1Bar",
    initialDelay: 5,
    work: 45,
    workRest: 45,
    workRepeat: 4,
    moduleRest: 0,
    moduleRepeat: 1,
    isPreset: true,
  },
  {
    id: "preset-c",
    name: "90s",
    initialDelay: 5,
    work: 90,
    workRest: 0,
    workRepeat: 1,
    moduleRest: 0,
    moduleRepeat: 1,
    isPreset: true,
  },
];
