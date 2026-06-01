"use client";

import { cn } from "@/lib/utils";

interface InputFieldProps {
  label: string;
  value: number;
  onChange: (val: number) => void;
  prefix?: string;
  suffix?: string;
  min?: number;
  max?: number;
  step?: number;
  helper?: string;
  className?: string;
}

export function InputField({
  label,
  value,
  onChange,
  prefix,
  suffix,
  min = 0,
  max,
  step = 1,
  helper,
  className,
}: InputFieldProps) {
  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <label className="text-xs font-medium text-muted-foreground">{label}</label>
      <div className="flex items-center rounded-lg border border-input bg-background focus-within:ring-2 focus-within:ring-ring transition-all">
        {prefix && (
          <span className="pl-3 text-sm text-muted-foreground select-none">
            {prefix}
          </span>
        )}
        <input
          type="number"
          value={value === 0 ? "" : value}
          placeholder="0"
          min={min}
          max={max}
          step={step}
          onChange={(e) =>
            onChange(e.target.value === "" ? 0 : parseFloat(e.target.value) || 0)
          }
          className="w-full bg-transparent px-3 py-2.5 text-sm font-medium outline-none appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        />
        {suffix && (
          <span className="pr-3 text-sm text-muted-foreground select-none">
            {suffix}
          </span>
        )}
      </div>
      {helper && (
        <p className="text-xs text-muted-foreground/70">{helper}</p>
      )}
    </div>
  );
}

interface SelectFieldProps {
  label: string;
  value: string;
  onChange: (val: string) => void;
  options: { value: string; label: string }[];
  className?: string;
}

export function SelectField({
  label,
  value,
  onChange,
  options,
  className,
}: SelectFieldProps) {
  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <label className="text-xs font-medium text-muted-foreground">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-lg border border-input bg-background px-3 py-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-ring transition-all cursor-pointer"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
