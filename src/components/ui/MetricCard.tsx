"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Status = "red" | "yellow" | "green" | "neutral";

interface MetricCardProps {
  label: string;
  value: string;
  subtitle?: string;
  status?: Status;
  icon?: ReactNode;
  trend?: string;
  className?: string;
}

const statusStyles: Record<Status, string> = {
  green: "border-green-500/30 bg-green-500/5",
  yellow: "border-yellow-500/30 bg-yellow-500/5",
  red: "border-red-500/30 bg-red-500/5",
  neutral: "border-border bg-card",
};

const statusBadge: Record<Status, string> = {
  green: "bg-green-500/20 text-green-500",
  yellow: "bg-yellow-500/20 text-yellow-600 dark:text-yellow-400",
  red: "bg-red-500/20 text-red-500",
  neutral: "bg-muted text-muted-foreground",
};

export function MetricCard({
  label,
  value,
  subtitle,
  status = "neutral",
  icon,
  trend,
  className,
}: MetricCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border p-4 transition-all hover:shadow-md",
        statusStyles[status],
        className
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium text-muted-foreground truncate uppercase tracking-wider">
            {label}
          </p>
          <p className="mt-1 text-xl font-bold text-foreground truncate">
            {value}
          </p>
          {subtitle && (
            <p className="mt-0.5 text-xs text-muted-foreground truncate">
              {subtitle}
            </p>
          )}
        </div>
        <div className="flex flex-col items-end gap-1 shrink-0">
          {icon && (
            <div
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-lg text-sm",
                statusBadge[status]
              )}
            >
              {icon}
            </div>
          )}
          {trend && (
            <span
              className={cn(
                "text-xs font-medium px-1.5 py-0.5 rounded",
                statusBadge[status]
              )}
            >
              {trend}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
