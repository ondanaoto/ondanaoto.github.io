import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import type { HiitParams, DisplayUnits } from "@/lib/hiit-storage";
import type { TimeUnit, HiitTimeField } from "@/types";

const unitMultiplier: Record<TimeUnit, number> = { s: 1, m: 60, h: 3600 };
const unitLabels: Record<TimeUnit, string> = { s: "秒", m: "分", h: "時間" };

interface ParameterFormProps {
  params: HiitParams;
  onChange: (params: HiitParams) => void;
  units: DisplayUnits;
  onUnitsChange: (units: DisplayUnits) => void;
  disabled?: boolean;
}

const fields: {
  key: keyof HiitParams;
  label: string;
  unit: string;
  min: number;
  color: "work" | "rest" | "break" | "none";
  isTime?: boolean;
}[] = [
  {
    key: "initialDelay",
    label: "Initial Delay",
    unit: "秒",
    min: 0,
    color: "none",
    isTime: true,
  },
  {
    key: "work",
    label: "Work",
    unit: "秒",
    min: 1,
    color: "work",
    isTime: true,
  },
  {
    key: "workRest",
    label: "Rest",
    unit: "秒",
    min: 0,
    color: "rest",
    isTime: true,
  },
  {
    key: "workRepeat",
    label: "Work Repeat",
    unit: "回",
    min: 1,
    color: "none",
  },
  {
    key: "moduleRest",
    label: "Break",
    unit: "秒",
    min: 0,
    color: "break",
    isTime: true,
  },
  {
    key: "moduleRepeat",
    label: "Bar",
    unit: "本",
    min: 1,
    color: "none",
  },
];

const colorStyles: Record<string, string> = {
  work: "border-rose-300 dark:border-rose-500/50 focus-visible:ring-rose-300",
  rest: "border-sky-300 dark:border-sky-500/50 focus-visible:ring-sky-300",
  break:
    "border-violet-300 dark:border-violet-500/50 focus-visible:ring-violet-300",
  none: "",
};

const labelColors: Record<string, string> = {
  work: "text-rose-500/80 dark:text-rose-400/70",
  rest: "text-sky-500/80 dark:text-sky-400/70",
  break: "text-violet-500/80 dark:text-violet-400/70",
  none: "",
};

export function ParameterForm({
  params,
  onChange,
  units,
  onUnitsChange,
  disabled,
}: ParameterFormProps) {
  const [editValues, setEditValues] = useState<
    Partial<Record<keyof HiitParams, string>>
  >({});

  const getUnit = (key: HiitTimeField): TimeUnit => units[key] ?? "s";
  const getMultiplier = (key: HiitTimeField): number =>
    unitMultiplier[getUnit(key)];

  const handleChange = (
    key: keyof HiitParams,
    value: string,
    isTime?: boolean,
  ) => {
    if (value === "") {
      setEditValues((prev) => ({ ...prev, [key]: "" }));
      return;
    }
    const num = isTime ? parseFloat(value) : parseInt(value, 10);
    if (isNaN(num) || num < 0) return;
    setEditValues((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
    const seconds = isTime
      ? Math.round(num * getMultiplier(key as HiitTimeField))
      : num;
    onChange({ ...params, [key]: seconds });
  };

  const handleBlur = (key: keyof HiitParams, min: number) => {
    if (key in editValues) {
      setEditValues((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
      onChange({ ...params, [key]: min });
    }
  };

  const displayValue = (key: keyof HiitParams, isTime?: boolean): number => {
    if (!isTime) return params[key];
    return params[key] / getMultiplier(key as HiitTimeField);
  };

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
      {fields.map(({ key, label, unit, min, color, isTime }) => (
        <div key={key} className="space-y-1.5">
          <Label htmlFor={key} className={cn("text-xs", labelColors[color])}>
            {label}
            {isTime ? (
              <select
                value={getUnit(key as HiitTimeField)}
                onChange={(e) =>
                  onUnitsChange({
                    ...units,
                    [key]: e.target.value as TimeUnit,
                  })
                }
                disabled={disabled}
                className="ml-1 text-muted-foreground bg-transparent border border-input rounded px-1 py-0.5 text-xs cursor-pointer focus:outline-none focus:ring-1 focus:ring-ring"
              >
                {(Object.keys(unitLabels) as TimeUnit[]).map((u) => (
                  <option key={u} value={u}>
                    {unitLabels[u]}
                  </option>
                ))}
              </select>
            ) : (
              <span className="text-muted-foreground ml-1">({unit})</span>
            )}
          </Label>
          <Input
            id={key}
            type="number"
            min={min}
            step={isTime ? "any" : undefined}
            value={editValues[key] ?? displayValue(key, isTime)}
            onChange={(e) => handleChange(key, e.target.value, isTime)}
            onBlur={() => handleBlur(key, min)}
            disabled={disabled}
            className={cn("h-8 text-sm", colorStyles[color])}
          />
        </div>
      ))}
    </div>
  );
}
