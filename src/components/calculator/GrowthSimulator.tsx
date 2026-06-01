"use client";

import { useState } from "react";
import { CalculatorInputs, CalculatorResults, GrowthSimulatorState } from "@/types/calculator";
import { calculate, fmtCurrency, fmt } from "@/lib/calculations";
import { Sliders } from "lucide-react";
import { cn } from "@/lib/utils";

interface SliderProps {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step: number;
  suffix?: string;
  description?: string;
}

function SimSlider({ label, value, onChange, min, max, step, suffix = "%", description }: SliderProps) {
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between items-center">
        <label className="text-xs font-medium">{label}</label>
        <span className="text-xs font-bold text-primary">
          {value > 0 ? "+" : ""}{value}{suffix}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full h-2 bg-muted rounded-full appearance-none cursor-pointer accent-primary"
      />
      {description && (
        <p className="text-xs text-muted-foreground">{description}</p>
      )}
    </div>
  );
}

interface GrowthSimulatorProps {
  inputs: CalculatorInputs;
  baseResults: CalculatorResults;
}

export function GrowthSimulator({ inputs, baseResults }: GrowthSimulatorProps) {
  const [sim, setSim] = useState<GrowthSimulatorState>({
    conversionRateIncrease: 0,
    aovIncrease: 0,
    cpcReduction: 0,
    ctrImprovement: 0,
    shippingCostReduction: 0,
  });

  const set = <K extends keyof GrowthSimulatorState>(k: K, v: number) =>
    setSim((s) => ({ ...s, [k]: v }));

  const simInputs: CalculatorInputs = {
    ...inputs,
    conversionRate: inputs.conversionRate * (1 + sim.conversionRateIncrease / 100),
    sellingPrice: inputs.sellingPrice + sim.aovIncrease,
    shippingCostPerOrder: inputs.shippingCostPerOrder * (1 - sim.shippingCostReduction / 100),
    clicks: sim.cpcReduction > 0
      ? Math.round(inputs.clicks * (1 + sim.cpcReduction / 100))
      : inputs.clicks,
    impressions: sim.ctrImprovement > 0
      ? Math.round(inputs.clicks / ((inputs.impressions > 0 ? inputs.clicks / inputs.impressions : 0.02) * (1 + sim.ctrImprovement / 100)))
      : inputs.impressions,
  };

  const simResults = calculate(simInputs);

  const profitDiff = simResults.netProfit - baseResults.netProfit;
  const roasDiff = simResults.roas - baseResults.roas;
  const marginDiff = simResults.profitMarginPercent - baseResults.profitMarginPercent;

  const resetAll = () => setSim({
    conversionRateIncrease: 0,
    aovIncrease: 0,
    cpcReduction: 0,
    ctrImprovement: 0,
    shippingCostReduction: 0,
  });

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-border bg-card p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Sliders className="h-4 w-4 text-primary" />
            </div>
            <h3 className="font-semibold">Growth Simulator</h3>
          </div>
          <button
            onClick={resetAll}
            className="text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            Reset
          </button>
        </div>

        <div className="space-y-4">
          <SimSlider
            label="Improve Conversion Rate"
            value={sim.conversionRateIncrease}
            onChange={(v) => set("conversionRateIncrease", v)}
            min={0}
            max={100}
            step={5}
            description={`Current: ${fmt(inputs.conversionRate, 2)}% → Simulated: ${fmt(simInputs.conversionRate, 2)}%`}
          />
          <SimSlider
            label="Increase AOV"
            value={sim.aovIncrease}
            onChange={(v) => set("aovIncrease", v)}
            min={0}
            max={500}
            step={10}
            suffix="₹"
            description={`Current: ₹${inputs.sellingPrice} → Simulated: ₹${inputs.sellingPrice + sim.aovIncrease}`}
          />
          <SimSlider
            label="Reduce CPC (more clicks for same spend)"
            value={sim.cpcReduction}
            onChange={(v) => set("cpcReduction", v)}
            min={0}
            max={50}
            step={5}
            description="Lower CPC means more clicks for the same budget"
          />
          <SimSlider
            label="Improve CTR"
            value={sim.ctrImprovement}
            onChange={(v) => set("ctrImprovement", v)}
            min={0}
            max={100}
            step={5}
            description="Better creatives = higher CTR = more clicks"
          />
          <SimSlider
            label="Reduce Shipping Cost"
            value={sim.shippingCostReduction}
            onChange={(v) => set("shippingCostReduction", v)}
            min={0}
            max={50}
            step={5}
            description={`Current: ₹${inputs.shippingCostPerOrder} → Simulated: ₹${fmt(simInputs.shippingCostPerOrder, 0)}`}
          />
        </div>
      </div>

      {/* Simulated Results */}
      <div className="rounded-xl border border-primary/30 bg-primary/5 p-5">
        <h3 className="text-sm font-semibold text-primary mb-4">Simulated Outcome</h3>
        <div className="grid grid-cols-3 gap-3">
          <div className="text-center">
            <p className="text-xs text-muted-foreground">Net Profit</p>
            <p className={cn("text-lg font-bold", simResults.netProfit >= 0 ? "text-green-500" : "text-red-500")}>
              {fmtCurrency(simResults.netProfit)}
            </p>
            {profitDiff !== 0 && (
              <p className={cn("text-xs", profitDiff > 0 ? "text-green-500" : "text-red-500")}>
                {profitDiff > 0 ? "+" : ""}{fmtCurrency(profitDiff)}
              </p>
            )}
          </div>
          <div className="text-center">
            <p className="text-xs text-muted-foreground">ROAS</p>
            <p className="text-lg font-bold text-primary">{fmt(simResults.roas, 2)}x</p>
            {roasDiff !== 0 && (
              <p className={cn("text-xs", roasDiff > 0 ? "text-green-500" : "text-red-500")}>
                {roasDiff > 0 ? "+" : ""}{fmt(roasDiff, 2)}x
              </p>
            )}
          </div>
          <div className="text-center">
            <p className="text-xs text-muted-foreground">Margin</p>
            <p className="text-lg font-bold">{fmt(simResults.profitMarginPercent, 1)}%</p>
            {marginDiff !== 0 && (
              <p className={cn("text-xs", marginDiff > 0 ? "text-green-500" : "text-red-500")}>
                {marginDiff > 0 ? "+" : ""}{fmt(marginDiff, 1)}%
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
