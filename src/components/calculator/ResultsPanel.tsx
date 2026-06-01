"use client";

import { CalculatorResults } from "@/types/calculator";
import { MetricCard } from "@/components/ui/MetricCard";
import { ScoreGauge } from "@/components/ui/ScoreGauge";
import { fmtCurrency, fmt } from "@/lib/calculations";
import {
  TrendingUp, TrendingDown, DollarSign, Target,
  ShoppingCart, Zap, BarChart2, ArrowUpRight,
} from "lucide-react";

interface ResultsPanelProps {
  results: CalculatorResults;
}

function roasStatus(roas: number, breakEven: number) {
  if (roas < breakEven) return "red";
  if (roas < breakEven * 1.3) return "yellow";
  return "green";
}

function marginStatus(margin: number) {
  if (margin < 10) return "red";
  if (margin < 20) return "yellow";
  return "green";
}

function profitStatus(profit: number) {
  if (profit < 0) return "red";
  if (profit < 5000) return "yellow";
  return "green";
}

export function ResultsPanel({ results }: ResultsPanelProps) {
  return (
    <div className="space-y-6">
      {/* Key Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
        <MetricCard
          label="Net Revenue"
          value={fmtCurrency(results.netRevenue)}
          subtitle={`Gross: ${fmtCurrency(results.grossRevenue)}`}
          icon={<DollarSign className="h-4 w-4" />}
          status="neutral"
        />
        <MetricCard
          label="Net Profit"
          value={fmtCurrency(results.netProfit)}
          subtitle={`Per order: ${fmtCurrency(results.netProfitPerOrder)}`}
          icon={results.netProfit >= 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
          status={profitStatus(results.netProfit)}
        />
        <MetricCard
          label="Profit Margin"
          value={`${fmt(results.profitMarginPercent, 1)}%`}
          subtitle={`Contribution: ${fmt(results.contributionMarginPercent, 1)}%`}
          icon={<BarChart2 className="h-4 w-4" />}
          status={marginStatus(results.profitMarginPercent)}
        />
        <MetricCard
          label="ROAS"
          value={`${fmt(results.roas, 2)}x`}
          subtitle={`Break-even: ${fmt(results.breakEvenROAS, 2)}x`}
          icon={<Target className="h-4 w-4" />}
          status={roasStatus(results.roas, results.breakEvenROAS)}
          trend={results.roas >= results.breakEvenROAS ? "Profitable" : "Below B/E"}
        />
        <MetricCard
          label="CPA"
          value={fmtCurrency(results.cpa)}
          subtitle={`B/E CPA: ${fmtCurrency(results.breakEvenCPA)}`}
          icon={<ShoppingCart className="h-4 w-4" />}
          status={results.cpa <= results.breakEvenCPA ? "green" : "red"}
        />
        <MetricCard
          label="MER"
          value={`${fmt(results.mer, 2)}x`}
          subtitle="Marketing Efficiency Ratio"
          icon={<Zap className="h-4 w-4" />}
          status={results.mer >= 3 ? "green" : results.mer >= 2 ? "yellow" : "red"}
        />
      </div>

      {/* Ad Metrics */}
      <div>
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Advertising Metrics
        </h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <MetricCard
            label="CTR"
            value={`${fmt(results.ctr, 2)}%`}
            status={results.ctr >= 1.5 ? "green" : results.ctr >= 1 ? "yellow" : "red"}
          />
          <MetricCard
            label="CPC"
            value={fmtCurrency(results.cpc)}
            subtitle={`B/E CPC: ${fmtCurrency(results.breakEvenCPC)}`}
            status={results.cpc <= results.breakEvenCPC ? "green" : "red"}
          />
          <MetricCard
            label="CPM"
            value={fmtCurrency(results.cpm)}
            subtitle={`Max CPM: ${fmtCurrency(results.maxAffordableCPM)}`}
          />
          <MetricCard
            label="Cost/Cart"
            value={fmtCurrency(results.costPerAddToCart)}
            subtitle={`Cost/Checkout: ${fmtCurrency(results.costPerCheckout)}`}
          />
        </div>
      </div>

      {/* Break-Even */}
      <div>
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Break-Even Metrics
        </h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <MetricCard label="Break-Even ROAS" value={`${fmt(results.breakEvenROAS, 2)}x`} status="neutral" />
          <MetricCard label="Break-Even CPA" value={fmtCurrency(results.breakEvenCPA)} status="neutral" />
          <MetricCard label="Break-Even CPC" value={fmtCurrency(results.breakEvenCPC)} status="neutral" />
          <MetricCard label="Max CPM" value={fmtCurrency(results.maxAffordableCPM)} status="neutral" />
        </div>
      </div>

      {/* Performance Scores */}
      <div>
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Performance Scores
        </h3>
        <div className="rounded-xl border border-border bg-card p-4">
          <div className="flex flex-wrap justify-around gap-4">
            <ScoreGauge label="ROAS Score" score={results.roasScore} />
            <ScoreGauge label="Profitability" score={results.profitabilityScore} />
            <ScoreGauge label="Store Health" score={results.storeHealthScore} />
          </div>
        </div>
      </div>

      {/* Cost Breakdown */}
      <div>
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Cost Breakdown
        </h3>
        <div className="rounded-xl border border-border bg-card p-4 space-y-2">
          {[
            { label: "Product Cost (COGS)", value: results.cogs },
            { label: "Shipping Costs", value: results.shippingCosts },
            { label: "COD Charges", value: results.codCosts },
            { label: "Gateway Fees", value: results.gatewayFees },
            { label: "GST on Fees", value: results.gstFees },
            { label: "Advertising", value: results.advertisingCosts },
            { label: "RTO Losses", value: results.rtoLosses },
          ].map(({ label, value }) => (
            <div key={label} className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground flex-1">{label}</span>
              <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary/60 rounded-full"
                  style={{
                    width: `${results.grossRevenue > 0 ? Math.min(100, (value / results.grossRevenue) * 100) : 0}%`,
                  }}
                />
              </div>
              <span className="text-xs font-medium tabular-nums w-24 text-right">
                {fmtCurrency(value)}
              </span>
            </div>
          ))}
          <div className="border-t border-border pt-2 flex justify-between">
            <span className="text-xs font-bold">Total Costs</span>
            <span className="text-xs font-bold">{fmtCurrency(results.totalCosts)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
