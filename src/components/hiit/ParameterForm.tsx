import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import type { HiitParams } from "@/lib/hiit-storage";

interface ParameterFormProps {
  params: HiitParams;
  onChange: (params: HiitParams) => void;
  disabled?: boolean;
}

const fields: {
  key: keyof HiitParams;
  label: string;
  unit: string;
  min: number;
  color: "work" | "rest" | "break" | "none";
}[] = [
  {
    key: "initialDelay",
    label: "Initial Delay",
    unit: "秒",
    min: 0,
    color: "none",
  },
  { key: "work", label: "Work", unit: "秒", min: 1, color: "work" },
  { key: "workRest", label: "Rest", unit: "秒", min: 0, color: "rest" },
  {
    key: "workRepeat",
    label: "Work Repeat",
    unit: "回",
    min: 1,
    color: "none",
  },
  { key: "moduleRest", label: "Break", unit: "秒", min: 0, color: "break" },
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
  break: "border-muted-foreground/25 focus-visible:ring-muted-foreground/25",
  none: "",
};

const labelColors: Record<string, string> = {
  work: "text-rose-500/80 dark:text-rose-400/70",
  rest: "text-sky-500/80 dark:text-sky-400/70",
  break: "text-muted-foreground",
  none: "",
};

export function ParameterForm({
  params,
  onChange,
  disabled,
}: ParameterFormProps) {
  const handleChange = (key: keyof HiitParams, value: string) => {
    const num = parseInt(value, 10);
    if (isNaN(num) || num < 0) return;
    onChange({ ...params, [key]: num });
  };

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
      {fields.map(({ key, label, unit, min, color }) => (
        <div key={key} className="space-y-1.5">
          <Label htmlFor={key} className={cn("text-xs", labelColors[color])}>
            {label}
            <span className="text-muted-foreground ml-1">({unit})</span>
          </Label>
          <Input
            id={key}
            type="number"
            min={min}
            value={params[key]}
            onChange={(e) => handleChange(key, e.target.value)}
            disabled={disabled}
            className={cn("h-8 text-sm", colorStyles[color])}
          />
        </div>
      ))}
    </div>
  );
}
