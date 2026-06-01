"use client";

import { useState, useMemo } from "react";
import { CalculatorInputs } from "@/types/calculator";
import { calculate } from "@/lib/calculations";
import { DEFAULT_INPUTS } from "@/lib/defaults";
import { InputPanel } from "./InputPanel";
import { ResultsPanel } from "./ResultsPanel";
import { Charts } from "./Charts";
import { AIAnalyst } from "./AIAnalyst";
import { GrowthSimulator } from "./GrowthSimulator";
import { ExportActions } from "./ExportActions";
import { BarChart2, Brain, Sliders, LineChart } from "lucide-react";
import { cn } from "@/lib/utils";

const TABS = [
  { id: "results", label: "Results", icon: BarChart2 },
  { id: "charts", label: "Charts", icon: LineChart },
  { id: "ai", label: "AI Analyst", icon: Brain },
  { id: "simulator", label: "Simulator", icon: Sliders },
] as const;

type Tab = (typeof TABS)[number]["id"];

export function CalculatorMain() {
  const [inputs, setInputs] = useState<CalculatorInputs>(DEFAULT_INPUTS);
  const [activeTab, setActiveTab] = useState<Tab>("results");

  const results = useMemo(() => calculate(inputs), [inputs]);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
      {/* Hero */}
      <div className="text-center mb-8">
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          Indian Ecommerce{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">
            Profit & ROAS
          </span>{" "}
          Calculator
        </h2>
        <p className="mt-2 text-muted-foreground text-sm sm:text-base max-w-2xl mx-auto">
          Calculate profitability, break-even ROAS, CPA, and get AI-powered recommendations
          tailored for Indian D2C & ecommerce businesses.
        </p>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-6">
        {/* Input Panel */}
        <div className="lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold">Calculator Inputs</h3>
            <button
              onClick={() => setInputs(DEFAULT_INPUTS)}
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Reset
            </button>
          </div>
          <InputPanel inputs={inputs} onChange={setInputs} />
        </div>

        {/* Results Area */}
        <div className="space-y-4 min-w-0">
          {/* Tab Navigation */}
          <div className="flex items-center gap-1 overflow-x-auto scrollbar-none">
            {TABS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={cn(
                  "flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium whitespace-nowrap transition-all",
                  activeTab === id
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {label}
              </button>
            ))}
            <div className="ml-auto">
              <ExportActions inputs={inputs} results={results} />
            </div>
          </div>

          {/* Tab Content */}
          {activeTab === "results" && <ResultsPanel results={results} />}
          {activeTab === "charts" && <Charts results={results} inputs={inputs} />}
          {activeTab === "ai" && <AIAnalyst inputs={inputs} results={results} />}
          {activeTab === "simulator" && (
            <GrowthSimulator inputs={inputs} baseResults={results} />
          )}
        </div>
      </div>
    </div>
  );
}
