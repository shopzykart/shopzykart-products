"use client";

import { CalculatorInputs, CalculatorResults } from "@/types/calculator";
import { fmtCurrency, fmt } from "@/lib/calculations";
import { Download, Share2, FileText } from "lucide-react";

interface ExportActionsProps {
  inputs: CalculatorInputs;
  results: CalculatorResults;
}

function downloadCSV(inputs: CalculatorInputs, results: CalculatorResults) {
  const rows = [
    ["Metric", "Value"],
    ["--- INPUTS ---", ""],
    ["Selling Price", `₹${inputs.sellingPrice}`],
    ["Product Cost", `₹${inputs.productCost}`],
    ["Quantity Sold", inputs.quantitySold],
    ["Shipping Cost/Order", `₹${inputs.shippingCostPerOrder}`],
    ["COD Charges", `₹${inputs.codCharges}`],
    ["RTO Rate", `${inputs.rtoRate}%`],
    ["Gateway Type", inputs.gatewayType],
    ["Gateway Fee", `${inputs.gatewayFeePercent}%`],
    ["Total Ad Spend", `₹${inputs.totalAdSpend}`],
    ["Impressions", inputs.impressions],
    ["Clicks", inputs.clicks],
    ["Purchases", inputs.purchases],
    ["--- RESULTS ---", ""],
    ["Gross Revenue", fmtCurrency(results.grossRevenue)],
    ["Net Revenue", fmtCurrency(results.netRevenue)],
    ["Net Profit", fmtCurrency(results.netProfit)],
    ["Profit Margin", `${fmt(results.profitMarginPercent, 2)}%`],
    ["ROAS", `${fmt(results.roas, 2)}x`],
    ["Break-Even ROAS", `${fmt(results.breakEvenROAS, 2)}x`],
    ["CPA", fmtCurrency(results.cpa)],
    ["CTR", `${fmt(results.ctr, 2)}%`],
    ["CPC", fmtCurrency(results.cpc)],
    ["ROAS Score", results.roasScore.toFixed(0)],
    ["Profitability Score", results.profitabilityScore.toFixed(0)],
    ["Store Health Score", results.storeHealthScore.toFixed(0)],
  ];

  const csv = rows.map((r) => r.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "ecommerce-profit-report.csv";
  a.click();
  URL.revokeObjectURL(url);
}

function copyShareURL() {
  const url = window.location.href;
  navigator.clipboard.writeText(url).then(() => {
    alert("Link copied to clipboard!");
  });
}

function printReport() {
  window.print();
}

export function ExportActions({ inputs, results }: ExportActionsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => downloadCSV(inputs, results)}
        className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-2 text-xs font-medium hover:bg-muted transition-colors"
      >
        <Download className="h-3.5 w-3.5" />
        Export CSV
      </button>
      <button
        onClick={printReport}
        className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-2 text-xs font-medium hover:bg-muted transition-colors"
      >
        <FileText className="h-3.5 w-3.5" />
        Print Report
      </button>
      <button
        onClick={copyShareURL}
        className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-2 text-xs font-medium hover:bg-muted transition-colors"
      >
        <Share2 className="h-3.5 w-3.5" />
        Share
      </button>
    </div>
  );
}
