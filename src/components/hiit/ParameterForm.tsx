import { useState } from "react";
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

const swatchColors: Record<string, string | undefined> = {
  work: "var(--hiit-work)",
  rest: "var(--hiit-rest)",
  break: "var(--hiit-break)",
  none: undefined,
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
    <div className="grid grid-cols-2 gap-x-5 gap-y-6 md:grid-cols-3">
      {fields.map(({ key, label, unit, min, color, isTime }) => (
        <div key={key} className="space-y-2">
          <div className="flex items-center gap-2 text-[0.875rem] font-bold">
            {swatchColors[color] && (
              <span
                className="hiit-swatch"
                style={{ background: swatchColors[color] }}
                aria-hidden="true"
              />
            )}
            <label htmlFor={key}>{label}</label>
            {isTime ? (
              <select
                aria-label={`${label} の単位`}
                value={getUnit(key as HiitTimeField)}
                onChange={(e) =>
                  onUnitsChange({
                    ...units,
                    [key]: e.target.value as TimeUnit,
                  })
                }
                disabled={disabled}
                className="hiit-select"
              >
                {(Object.keys(unitLabels) as TimeUnit[]).map((u) => (
                  <option key={u} value={u}>
                    {unitLabels[u]}
                  </option>
                ))}
              </select>
            ) : (
              <span className="text-[0.75rem] font-medium text-mute">
                ({unit})
              </span>
            )}
          </div>
          <input
            id={key}
            type="number"
            min={min}
            step={isTime ? "any" : undefined}
            value={editValues[key] ?? displayValue(key, isTime)}
            onChange={(e) => handleChange(key, e.target.value, isTime)}
            onBlur={() => handleBlur(key, min)}
            disabled={disabled}
            className="hiit-input"
          />
        </div>
      ))}
    </div>
  );
}
