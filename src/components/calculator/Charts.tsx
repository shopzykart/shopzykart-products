"use client";

import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  BarChart, Bar, LineChart, Line, Legend,
} from "recharts";
import { CalculatorResults, CalculatorInputs } from "@/types/calculator";
import { fmtCurrency, fmt } from "@/lib/calculations";
import { calculate } from "@/lib/calculations";

const COLORS = ["#6366f1", "#8b5cf6", "#ec4899", "#f59e0b", "#10b981", "#3b82f6", "#ef4444"];

interface ChartsProps {
  results: CalculatorResults;
  inputs: CalculatorInputs;
}

export function CostPieChart({ results }: { results: CalculatorResults }) {
  const data = [
    { name: "COGS", value: results.cogs },
    { name: "Shipping", value: results.shippingCosts },
    { name: "COD", value: results.codCosts },
    { name: "Gateway", value: results.gatewayFees + results.gstFees },
    { name: "Ads", value: results.advertisingCosts },
    { name: "RTO", value: results.rtoLosses },
    { name: "Profit", value: Math.max(0, results.netProfit) },
  ].filter((d) => d.value > 0);

  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <h3 className="text-sm font-semibold mb-4">Revenue Distribution</h3>
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={85}
            paddingAngle={2}
            dataKey="value"
          >
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            formatter={(v) => fmtCurrency(Number(v))}
            contentStyle={{
              background: "hsl(var(--card))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "8px",
              fontSize: "12px",
            }}
          />
        </PieChart>
      </ResponsiveContainer>
      <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2">
        {data.map((d, i) => (
          <div key={d.name} className="flex items-center gap-1.5">
            <div
              className="h-2.5 w-2.5 rounded-full shrink-0"
              style={{ background: COLORS[i % COLORS.length] }}
            />
            <span className="text-xs text-muted-foreground">{d.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function FunnelChart({ inputs }: { inputs: CalculatorInputs }) {
  const steps = [
    { name: "Impressions", value: inputs.impressions, pct: 100 },
    {
      name: "Clicks",
      value: inputs.clicks,
      pct: inputs.impressions > 0 ? (inputs.clicks / inputs.impressions) * 100 : 0,
    },
    {
      name: "Add to Cart",
      value: inputs.addToCarts,
      pct: inputs.clicks > 0 ? (inputs.addToCarts / inputs.clicks) * 100 : 0,
    },
    {
      name: "Checkout",
      value: inputs.initiateCheckouts,
      pct: inputs.addToCarts > 0 ? (inputs.initiateCheckouts / inputs.addToCarts) * 100 : 0,
    },
    {
      name: "Purchase",
      value: inputs.purchases,
      pct: inputs.initiateCheckouts > 0 ? (inputs.purchases / inputs.initiateCheckouts) * 100 : 0,
    },
  ];

  const max = steps[0].value || 1;

  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <h3 className="text-sm font-semibold mb-4">Conversion Funnel</h3>
      <div className="space-y-2">
        {steps.map((step, i) => (
          <div key={step.name} className="flex items-center gap-3">
            <span className="text-xs text-muted-foreground w-20 shrink-0">
              {step.name}
            </span>
            <div className="flex-1 bg-muted rounded-full h-7 overflow-hidden relative">
              <div
                className="h-full rounded-full flex items-center justify-end pr-2 transition-all"
                style={{
                  width: `${Math.max(4, (step.value / max) * 100)}%`,
                  background: `hsl(${240 - i * 40}, 70%, 60%)`,
                }}
              >
                <span className="text-xs font-bold text-white">
                  {step.value.toLocaleString("en-IN")}
                </span>
              </div>
            </div>
            <span className="text-xs text-muted-foreground w-12 text-right shrink-0">
              {i === 0 ? "—" : `${fmt(step.pct, 1)}%`}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProfitTrendChart({ results, inputs }: ChartsProps) {
  const data = Array.from({ length: 10 }, (_, i) => {
    const multiplier = 0.5 + i * 0.2;
    const qty = Math.round(inputs.quantitySold * multiplier);
    const simInputs = { ...inputs, quantitySold: qty, totalAdSpend: inputs.totalAdSpend * multiplier };
    const simResults = calculate(simInputs);
    return {
      qty,
      profit: Math.round(simResults.netProfit),
      margin: Math.round(simResults.profitMarginPercent * 10) / 10,
      revenue: Math.round(simResults.netRevenue),
    };
  });

  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <h3 className="text-sm font-semibold mb-4">Profit Trend Simulation</h3>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="profitGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis
            dataKey="qty"
            tick={{ fontSize: 10 }}
            tickFormatter={(v) => `${v}`}
            label={{ value: "Qty Sold", position: "insideBottom", offset: -2, fontSize: 10 }}
          />
          <YAxis
            tick={{ fontSize: 10 }}
            tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
          />
          <Tooltip
            formatter={(v, name) =>
              name === "margin" ? [`${fmt(Number(v), 1)}%`, "Margin"] : [fmtCurrency(Number(v)), "Profit"]
            }
            contentStyle={{
              background: "hsl(var(--card))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "8px",
              fontSize: "12px",
            }}
          />
          <Area
            type="monotone"
            dataKey="profit"
            stroke="#6366f1"
            strokeWidth={2}
            fill="url(#profitGrad)"
            name="Profit"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ROASSensitivityChart({ results, inputs }: ChartsProps) {
  const data = Array.from({ length: 9 }, (_, i) => {
    const spend = inputs.totalAdSpend * (0.5 + i * 0.25);
    const simInputs = { ...inputs, totalAdSpend: spend };
    const simResults = calculate(simInputs);
    return {
      spend: Math.round(spend / 1000),
      roas: Math.round(simResults.roas * 100) / 100,
      profit: Math.round(simResults.netProfit),
    };
  });

  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <h3 className="text-sm font-semibold mb-4">ROAS Sensitivity (vs Ad Spend)</h3>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis
            dataKey="spend"
            tick={{ fontSize: 10 }}
            tickFormatter={(v) => `₹${v}k`}
          />
          <YAxis
            yAxisId="roas"
            tick={{ fontSize: 10 }}
            tickFormatter={(v) => `${v}x`}
          />
          <YAxis
            yAxisId="profit"
            orientation="right"
            tick={{ fontSize: 10 }}
            tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
          />
          <Tooltip
            formatter={(v, name) =>
              name === "ROAS" ? [`${fmt(Number(v), 2)}x`, "ROAS"] : [fmtCurrency(Number(v)), "Profit"]
            }
            contentStyle={{
              background: "hsl(var(--card))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "8px",
              fontSize: "12px",
            }}
          />
          <Legend />
          <Line
            yAxisId="roas"
            type="monotone"
            dataKey="roas"
            stroke="#6366f1"
            strokeWidth={2}
            dot={false}
            name="ROAS"
          />
          <Line
            yAxisId="profit"
            type="monotone"
            dataKey="profit"
            stroke="#10b981"
            strokeWidth={2}
            dot={false}
            name="Profit"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function Charts({ results, inputs }: ChartsProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <CostPieChart results={results} />
      <FunnelChart inputs={inputs} />
      <ProfitTrendChart results={results} inputs={inputs} />
      <ROASSensitivityChart results={results} inputs={inputs} />
    </div>
  );
}
