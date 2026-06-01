import { CalculatorInputs, CalculatorResults, AIRecommendation } from "@/types/calculator";
import { fmtCurrency, fmt } from "./calculations";

export function generateRecommendations(
  inputs: CalculatorInputs,
  results: CalculatorResults
): AIRecommendation[] {
  const recs: AIRecommendation[] = [];

  // CTR Analysis
  if (results.ctr > 0 && results.ctr < 1) {
    recs.push({
      type: "critical",
      title: "CTR is Critically Low",
      description: `Your CTR of ${fmt(results.ctr, 2)}% is extremely low. Your creatives are not stopping users from scrolling. Test stronger hooks, UGC creatives, and curiosity-driven thumbnails. Industry benchmark for Indian ecom is 1.5-3%.`,
      action: "Test 3-5 new ad creatives with pattern-interrupt hooks immediately.",
    });
  } else if (results.ctr >= 1 && results.ctr < 1.5) {
    recs.push({
      type: "warning",
      title: "CTR Below Industry Average",
      description: `Your CTR of ${fmt(results.ctr, 2)}% is below the 1.5-3% benchmark. Consider testing new ad angles, emotional triggers, and social proof elements in your creatives.`,
      action: "A/B test headlines and primary visuals to improve scroll-stop rate.",
    });
  }

  // ROAS Analysis
  if (results.roas < results.breakEvenROAS && results.roas > 0) {
    const cpaDiff = results.cpa - results.breakEvenCPA;
    const aovNeeded = results.effectiveAOV * (results.breakEvenROAS / results.roas);
    recs.push({
      type: "critical",
      title: "Campaigns Are Losing Money",
      description: `Your ROAS of ${fmt(results.roas, 2)}x is below your break-even ROAS of ${fmt(results.breakEvenROAS, 2)}x. You need to reduce CPA by ${fmtCurrency(cpaDiff)} or increase AOV to ${fmtCurrency(aovNeeded)} to reach profitability.`,
      action: `Target a CPA below ${fmtCurrency(results.breakEvenCPA)} or add upsells to increase AOV above ${fmtCurrency(aovNeeded)}.`,
    });
  } else if (results.roas >= results.breakEvenROAS && results.roas < results.breakEvenROAS * 1.3) {
    recs.push({
      type: "warning",
      title: "ROAS Near Break-Even",
      description: `Your ROAS of ${fmt(results.roas, 2)}x is barely above break-even (${fmt(results.breakEvenROAS, 2)}x). You have thin margins. Optimize ads to push ROAS above ${fmt(results.breakEvenROAS * 1.5, 2)}x for healthy profitability.`,
      action: "Pause underperforming ad sets and scale winners to improve overall ROAS.",
    });
  } else if (results.roas >= results.breakEvenROAS * 1.5) {
    recs.push({
      type: "success",
      title: "Strong ROAS — Scale Opportunity",
      description: `Your ROAS of ${fmt(results.roas, 2)}x is significantly above break-even (${fmt(results.breakEvenROAS, 2)}x). This is a strong signal to increase ad budget on winning campaigns.`,
      action: "Increase budget by 20-30% on top-performing ad sets while monitoring CPA.",
    });
  }

  // Conversion Rate Analysis
  if (inputs.conversionRate > 0 && inputs.conversionRate < 1) {
    recs.push({
      type: "critical",
      title: "Conversion Rate is Too Low",
      description: `Your conversion rate of ${fmt(inputs.conversionRate, 2)}% is critically low. Traffic may be acceptable, but your product page is not converting. Industry average for Indian D2C is 1.5-3%.`,
      action: "Add customer reviews, trust badges, size charts, and clearer CTAs. Consider a product page redesign.",
    });
  } else if (inputs.conversionRate >= 1 && inputs.conversionRate < 2) {
    recs.push({
      type: "warning",
      title: "Conversion Rate Below Average",
      description: `At ${fmt(inputs.conversionRate, 2)}%, your conversion rate is below the 2-3% benchmark. Small improvements here can massively impact profitability.`,
      action: "Test urgency elements (limited stock, countdown timers) and simplify the checkout flow.",
    });
  }

  // Shipping Cost Analysis
  const shippingPercent = results.grossRevenue > 0 ? (results.shippingCosts / results.grossRevenue) * 100 : 0;
  if (shippingPercent > 15) {
    recs.push({
      type: "critical",
      title: "Shipping Costs Are Eating Your Margins",
      description: `Shipping is consuming ${fmt(shippingPercent, 1)}% of your revenue — far above the 8-12% healthy benchmark. This is your biggest margin killer.`,
      action: "Negotiate rates with Delhivery, Shiprocket, or XpressBees. Consider free shipping above a threshold to increase AOV.",
    });
  } else if (shippingPercent > 10) {
    recs.push({
      type: "warning",
      title: "Shipping Costs Above Benchmark",
      description: `Shipping is ${fmt(shippingPercent, 1)}% of revenue. Bundle shipping into the product price or offer free shipping above ₹599 to improve perceived value.`,
    });
  }

  // RTO Rate Analysis
  if (inputs.rtoRate > 30) {
    recs.push({
      type: "critical",
      title: "RTO Rate is Dangerously High",
      description: `Your ${fmt(inputs.rtoRate, 1)}% RTO rate is extremely high, costing you ${fmtCurrency(results.rtoLosses)} per cycle. Indian ecom average is 20-25%.`,
      action: "Implement NDR calling workflow, reduce COD for high-risk pincodes, and add prepaid discounts to shift customers from COD.",
    });
  } else if (inputs.rtoRate > 20) {
    recs.push({
      type: "warning",
      title: "RTO Rate Needs Attention",
      description: `Your ${fmt(inputs.rtoRate, 1)}% RTO rate is above average. Offer prepaid discount of ₹50-100 to shift buyers from COD and reduce return losses.`,
    });
  }

  // Profit Margin Analysis
  if (results.profitMarginPercent < 0) {
    recs.push({
      type: "critical",
      title: "Business is Operating at a Loss",
      description: `Your net margin is ${fmt(results.profitMarginPercent, 1)}%. Every order is losing ${fmtCurrency(Math.abs(results.netProfitPerOrder))}. Immediate action required.`,
      action: "Stop scaling ads until costs are restructured. Review product cost, shipping, and ad spend.",
    });
  } else if (results.profitMarginPercent > 30) {
    recs.push({
      type: "success",
      title: "Excellent Profit Margins — Time to Scale",
      description: `Your ${fmt(results.profitMarginPercent, 1)}% profit margin is exceptional. You have significant room to increase ad spend aggressively and capture market share.`,
      action: "Allocate 40-50% of profits back into advertising to grow at a sustainable rate.",
    });
  }

  // CPC Analysis
  if (results.cpc > results.breakEvenCPC && results.breakEvenCPC > 0) {
    recs.push({
      type: "warning",
      title: "CPC Exceeds Break-Even Threshold",
      description: `Your CPC of ${fmtCurrency(results.cpc)} exceeds your break-even CPC of ${fmtCurrency(results.breakEvenCPC)}. You're paying too much per click to be profitable.`,
      action: "Improve ad relevance score, test new audiences, and use interest stacking to reduce CPC.",
    });
  }

  // Add-to-cart drop-off analysis
  if (addToCartRate(inputs) > 0 && checkoutRate(inputs) > 0) {
    const cartToCheckout = initiateCheckoutFromCart(inputs);
    if (cartToCheckout < 50) {
      recs.push({
        type: "warning",
        title: "High Cart Abandonment",
        description: `Only ${fmt(cartToCheckout, 1)}% of cart additions reach checkout. Cart abandonment is costing you significant revenue.`,
        action: "Enable cart abandonment WhatsApp/SMS flows and display trust signals on cart page.",
      });
    }
  }

  return recs.slice(0, 7);
}

function addToCartRate(inputs: CalculatorInputs): number {
  return inputs.clicks > 0 ? (inputs.addToCarts / inputs.clicks) * 100 : 0;
}

function checkoutRate(inputs: CalculatorInputs): number {
  return inputs.clicks > 0 ? (inputs.initiateCheckouts / inputs.clicks) * 100 : 0;
}

function initiateCheckoutFromCart(inputs: CalculatorInputs): number {
  return inputs.addToCarts > 0 ? (inputs.initiateCheckouts / inputs.addToCarts) * 100 : 0;
}

export function generateBusinessSummary(
  results: CalculatorResults,
  inputs: CalculatorInputs
): string {
  if (results.netProfit < 0) {
    return `Your business is currently operating at a loss of ${fmtCurrency(Math.abs(results.netProfit))}. The primary drivers are ${results.advertisingCosts > results.cogs ? "high advertising costs" : "high product costs"} and ${inputs.rtoRate > 20 ? "elevated RTO rates" : "thin margins"}. Immediate restructuring is needed before scaling.`;
  } else if (results.profitMarginPercent < 10) {
    return `Your business is marginally profitable at ${fmt(results.profitMarginPercent, 1)}% margin. While not losing money, you have very little buffer. Focus on improving conversion rates and reducing variable costs to build healthier margins before scaling.`;
  } else if (results.profitMarginPercent < 25) {
    return `Your business shows solid profitability at ${fmt(results.profitMarginPercent, 1)}% margin with a ROAS of ${fmt(results.roas, 2)}x. There's room to optimize further. Focus on the recommendations below to push margins above 25% before aggressive scaling.`;
  } else {
    return `Excellent business health! With ${fmt(results.profitMarginPercent, 1)}% margins and ${fmt(results.roas, 2)}x ROAS, your unit economics are strong. This is the time to scale advertising aggressively and capture market share.`;
  }
}
