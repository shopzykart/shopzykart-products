import { CalculatorInputs, CalculatorResults } from "@/types/calculator";

export const GATEWAY_FEES: Record<string, number> = {
  cashfree: 1.75,
  razorpay: 2.0,
  payu: 2.0,
  custom: 2.0,
};

export function calculate(inputs: CalculatorInputs): CalculatorResults {
  const {
    sellingPrice,
    productCost,
    quantitySold,
    shippingCostPerOrder,
    codCharges,
    rtoRate,
    gatewayType,
    gatewayFeePercent,
    gstOnGatewayFees,
    totalAdSpend,
    impressions,
    clicks,
    addToCarts,
    initiateCheckouts,
    purchases,
    conversionRate,
    aovOverride,
  } = inputs;

  const effectiveGatewayFee =
    gatewayType === "custom" ? gatewayFeePercent : GATEWAY_FEES[gatewayType];
  const effectiveAOV = aovOverride > 0 ? aovOverride : sellingPrice;
  const qty = quantitySold > 0 ? quantitySold : 1;

  // Revenue
  const grossRevenue = effectiveAOV * qty;
  const rtoLossRevenue = grossRevenue * (rtoRate / 100);
  const netRevenue = grossRevenue - rtoLossRevenue;

  // Costs
  const cogs = productCost * qty;
  const shippingCosts = shippingCostPerOrder * qty;
  const codCosts = codCharges * qty;
  const gatewayFeesAmt = netRevenue * (effectiveGatewayFee / 100);
  const gstFeesAmt = gatewayFeesAmt * (gstOnGatewayFees / 100);
  const advertisingCosts = totalAdSpend;

  // RTO Losses include product cost + shipping for returned orders
  const rtoOrders = qty * (rtoRate / 100);
  const rtoLosses = rtoOrders * (productCost + shippingCostPerOrder);

  const totalCosts =
    cogs +
    shippingCosts +
    codCosts +
    gatewayFeesAmt +
    gstFeesAmt +
    advertisingCosts +
    rtoLosses;

  // Profitability
  const grossProfit = grossRevenue - cogs - shippingCosts - codCosts;
  const netProfit = netRevenue - totalCosts;
  const profitMarginPercent =
    netRevenue > 0 ? (netProfit / netRevenue) * 100 : 0;
  const variableCosts =
    cogs + shippingCosts + codCosts + gatewayFeesAmt + gstFeesAmt;
  const contributionMargin = netRevenue - variableCosts;
  const contributionMarginPercent =
    netRevenue > 0 ? (contributionMargin / netRevenue) * 100 : 0;
  const profitPerOrder = grossProfit / qty;
  const netProfitPerOrder = netProfit / qty;

  // Advertising Metrics
  const cpc = clicks > 0 ? totalAdSpend / clicks : 0;
  const cpm = impressions > 0 ? (totalAdSpend / impressions) * 1000 : 0;
  const ctr = impressions > 0 ? (clicks / impressions) * 100 : 0;
  const purchasesCount = purchases > 0 ? purchases : qty;
  const cpa = purchasesCount > 0 ? totalAdSpend / purchasesCount : 0;
  const roas = totalAdSpend > 0 ? grossRevenue / totalAdSpend : 0;
  const mer = totalAdSpend > 0 ? netRevenue / totalAdSpend : 0;
  const costPerAddToCart =
    addToCarts > 0 ? totalAdSpend / addToCarts : 0;
  const costPerCheckout =
    initiateCheckouts > 0 ? totalAdSpend / initiateCheckouts : 0;

  // Break-Even Metrics
  const nonAdCosts =
    cogs + shippingCosts + codCosts + gatewayFeesAmt + gstFeesAmt + rtoLosses;
  const breakEvenROAS = grossRevenue > 0 ? grossRevenue / (grossRevenue - nonAdCosts) : 0;
  const breakEvenCPA = effectiveAOV > 0 ? effectiveAOV * (contributionMarginPercent / 100) : 0;
  const convRate = conversionRate > 0 ? conversionRate / 100 : 0.02;
  const breakEvenCPC = breakEvenCPA * convRate;
  const maxAffordableCPM =
    breakEvenCPC > 0 && ctr > 0 ? breakEvenCPC * (ctr / 100) * 1000 : 0;

  // Scores
  const roasScore = Math.min(100, Math.max(0, ((roas - breakEvenROAS) / breakEvenROAS) * 50 + 50));
  const profitabilityScore = Math.min(100, Math.max(0, profitMarginPercent * 3.33));
  const ctrScore = Math.min(100, ctr * 20);
  const conversionScore = Math.min(100, conversionRate * 10);
  const storeHealthScore = (ctrScore + conversionScore + profitabilityScore) / 3;

  return {
    grossRevenue,
    netRevenue,
    cogs,
    shippingCosts,
    codCosts,
    gatewayFees: gatewayFeesAmt,
    gstFees: gstFeesAmt,
    advertisingCosts,
    rtoLosses,
    totalCosts,
    grossProfit,
    netProfit,
    profitMarginPercent,
    contributionMarginPercent,
    profitPerOrder,
    netProfitPerOrder,
    cpc,
    cpm,
    ctr,
    cpa,
    roas,
    mer,
    costPerAddToCart,
    costPerCheckout,
    breakEvenROAS,
    breakEvenCPA,
    breakEvenCPC,
    maxAffordableCPM,
    roasScore: isNaN(roasScore) ? 0 : roasScore,
    profitabilityScore: isNaN(profitabilityScore) ? 0 : profitabilityScore,
    storeHealthScore: isNaN(storeHealthScore) ? 0 : storeHealthScore,
    effectiveAOV,
  };
}

export function fmt(value: number, decimals = 2): string {
  return new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

export function fmtCurrency(value: number): string {
  return `₹${fmt(value)}`;
}
