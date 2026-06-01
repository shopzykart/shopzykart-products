"use client";

import { CalculatorInputs, CalculatorResults, AIRecommendation } from "@/types/calculator";
import { generateRecommendations, generateBusinessSummary } from "@/lib/aiEngine";
import { AlertCircle, CheckCircle, AlertTriangle, Info, TrendingUp, Zap, Target } from "lucide-react";
import { cn } from "@/lib/utils";
import { fmtCurrency, fmt } from "@/lib/calculations";

const iconMap = {
  critical: AlertCircle,
  warning: AlertTriangle,
  success: CheckCircle,
  info: Info,
};

const colorMap = {
  critical: "border-red-500/30 bg-red-500/5 text-red-600 dark:text-red-400",
  warning: "border-yellow-500/30 bg-yellow-500/5 text-yellow-700 dark:text-yellow-400",
  success: "border-green-500/30 bg-green-500/5 text-green-700 dark:text-green-400",
  info: "border-blue-500/30 bg-blue-500/5 text-blue-700 dark:text-blue-400",
};

function RecommendationCard({ rec }: { rec: AIRecommendation }) {
  const Icon = iconMap[rec.type];
  return (
    <div className={cn("rounded-xl border p-4 space-y-2", colorMap[rec.type])}>
      <div className="flex items-start gap-2">
        <Icon className="h-4 w-4 mt-0.5 shrink-0" />
        <p className="text-sm font-semibold">{rec.title}</p>
      </div>
      <p className="text-xs leading-relaxed opacity-90">{rec.description}</p>
      {rec.action && (
        <div className="flex items-start gap-1.5 pt-1">
          <Zap className="h-3 w-3 shrink-0 mt-0.5" />
          <p className="text-xs font-medium">{rec.action}</p>
        </div>
      )}
    </div>
  );
}

interface AIAnalystProps {
  inputs: CalculatorInputs;
  results: CalculatorResults;
}

export function AIAnalyst({ inputs, results }: AIAnalystProps) {
  const recs = generateRecommendations(inputs, results);
  const summary = generateBusinessSummary(results, inputs);

  const biggest = recs.find((r) => r.type === "critical") || recs[0];
  const opportunity = recs.find((r) => r.type === "success") || recs[recs.length - 1];

  const cogsPercent = results.grossRevenue > 0 ? (results.cogs / results.grossRevenue) * 100 : 0;
  const shippingPercent = results.grossRevenue > 0 ? (results.shippingCosts / results.grossRevenue) * 100 : 0;
  const adPercent = results.grossRevenue > 0 ? (results.advertisingCosts / results.grossRevenue) * 100 : 0;

  const growth30 = results.netProfit * 1.3;
  const growth90 = results.netProfit * 1.7;

  return (
    <div className="space-y-5">
      {/* Summary */}
      <div className="rounded-xl border border-border bg-card p-5">
        <div className="flex items-center gap-2 mb-3">
          <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
            <Target className="h-4 w-4 text-primary" />
          </div>
          <h3 className="font-semibold">Business Health Summary</h3>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">{summary}</p>

        <div className="mt-4 grid grid-cols-3 gap-3">
          <div className="text-center">
            <p className="text-xs text-muted-foreground">COGS %</p>
            <p className="font-bold text-sm">{fmt(cogsPercent, 1)}%</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-muted-foreground">Shipping %</p>
            <p className="font-bold text-sm">{fmt(shippingPercent, 1)}%</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-muted-foreground">Ad Spend %</p>
            <p className="font-bold text-sm">{fmt(adPercent, 1)}%</p>
          </div>
        </div>
      </div>

      {/* Top Improvements */}
      <div>
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-1">
          <Zap className="h-3.5 w-3.5" />
          Top Recommendations
        </h3>
        <div className="space-y-3">
          {recs.map((rec, i) => (
            <RecommendationCard key={i} rec={rec} />
          ))}
          {recs.length === 0 && (
            <div className="rounded-xl border border-green-500/30 bg-green-500/5 p-4 text-center text-sm text-green-600 dark:text-green-400">
              Your business metrics look excellent! Keep monitoring and scale up.
            </div>
          )}
        </div>
      </div>

      {/* Bottleneck + Opportunity */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-4">
          <h4 className="text-xs font-bold text-red-600 dark:text-red-400 uppercase tracking-wider mb-2">
            Biggest Bottleneck
          </h4>
          <p className="text-sm font-medium">{biggest?.title || "No critical issues"}</p>
          <p className="text-xs text-muted-foreground mt-1">
            {biggest?.action || "Monitor key metrics regularly."}
          </p>
        </div>
        <div className="rounded-xl border border-green-500/20 bg-green-500/5 p-4">
          <h4 className="text-xs font-bold text-green-600 dark:text-green-400 uppercase tracking-wider mb-2">
            Biggest Opportunity
          </h4>
          <p className="text-sm font-medium">{opportunity?.title || "Scale advertising"}</p>
          <p className="text-xs text-muted-foreground mt-1">
            {opportunity?.action || "Increase ad budget while maintaining ROAS."}
          </p>
        </div>
      </div>

      {/* Growth Forecast */}
      <div className="rounded-xl border border-border bg-card p-4">
        <div className="flex items-center gap-2 mb-3">
          <TrendingUp className="h-4 w-4 text-primary" />
          <h3 className="text-sm font-semibold">Growth Forecast</h3>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div className="text-center p-3 rounded-lg bg-muted/50">
            <p className="text-xs text-muted-foreground">Current</p>
            <p className={cn("font-bold", results.netProfit >= 0 ? "text-green-500" : "text-red-500")}>
              {fmtCurrency(results.netProfit)}
            </p>
          </div>
          <div className="text-center p-3 rounded-lg bg-muted/50">
            <p className="text-xs text-muted-foreground">+30% Growth</p>
            <p className="font-bold text-primary">{fmtCurrency(growth30)}</p>
          </div>
          <div className="text-center p-3 rounded-lg bg-muted/50">
            <p className="text-xs text-muted-foreground">+70% Growth</p>
            <p className="font-bold text-primary">{fmtCurrency(growth90)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
