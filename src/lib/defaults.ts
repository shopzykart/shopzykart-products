import { CalculatorInputs } from "@/types/calculator";

export const DEFAULT_INPUTS: CalculatorInputs = {
  sellingPrice: 999,
  productCost: 250,
  quantitySold: 100,
  shippingCostPerOrder: 80,
  codCharges: 35,
  rtoRate: 20,
  gatewayType: "razorpay",
  gatewayFeePercent: 2.0,
  gstOnGatewayFees: 18,
  totalAdSpend: 15000,
  impressions: 100000,
  clicks: 2000,
  addToCarts: 400,
  initiateCheckouts: 200,
  purchases: 100,
  conversionRate: 2,
  aovOverride: 0,
  returningCustomerRate: 15,
};
