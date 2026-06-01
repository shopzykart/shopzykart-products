export interface CalculatorInputs {
  // Product
  sellingPrice: number;
  productCost: number;
  quantitySold: number;

  // Shipping
  shippingCostPerOrder: number;
  codCharges: number;
  rtoRate: number;

  // Payment Gateway
  gatewayType: "cashfree" | "razorpay" | "payu" | "custom";
  gatewayFeePercent: number;
  gstOnGatewayFees: number;

  // Advertising
  totalAdSpend: number;
  impressions: number;
  clicks: number;
  addToCarts: number;
  initiateCheckouts: number;
  purchases: number;

  // Store Metrics
  conversionRate: number;
  aovOverride: number;
  returningCustomerRate: number;
}

export interface CalculatorResults {
  // Revenue
  grossRevenue: number;
  netRevenue: number;

  // Costs
  cogs: number;
  shippingCosts: number;
  codCosts: number;
  gatewayFees: number;
  gstFees: number;
  advertisingCosts: number;
  rtoLosses: number;
  totalCosts: number;

  // Profitability
  grossProfit: number;
  netProfit: number;
  profitMarginPercent: number;
  contributionMarginPercent: number;
  profitPerOrder: number;
  netProfitPerOrder: number;

  // Advertising
  cpc: number;
  cpm: number;
  ctr: number;
  cpa: number;
  roas: number;
  mer: number;
  costPerAddToCart: number;
  costPerCheckout: number;

  // Break-Even
  breakEvenROAS: number;
  breakEvenCPA: number;
  breakEvenCPC: number;
  maxAffordableCPM: number;

  // Scores
  roasScore: number;
  profitabilityScore: number;
  storeHealthScore: number;

  // Effective AOV
  effectiveAOV: number;
}

export interface AIRecommendation {
  type: "critical" | "warning" | "success" | "info";
  title: string;
  description: string;
  action?: string;
}

export interface GrowthSimulatorState {
  conversionRateIncrease: number;
  aovIncrease: number;
  cpcReduction: number;
  ctrImprovement: number;
  shippingCostReduction: number;
}
