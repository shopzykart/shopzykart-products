"use client";

import { CalculatorInputs } from "@/types/calculator";
import { InputField, SelectField } from "@/components/ui/InputField";
import { GATEWAY_FEES } from "@/lib/calculations";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
  title: string;
  icon: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

function Section({ title, icon, children, defaultOpen = true }: SectionProps) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-muted/50 transition-colors"
      >
        <div className="flex items-center gap-2">
          <span>{icon}</span>
          <span className="text-sm font-semibold">{title}</span>
        </div>
        <ChevronDown
          className={cn(
            "h-4 w-4 text-muted-foreground transition-transform",
            open && "rotate-180"
          )}
        />
      </button>
      {open && (
        <div className="px-4 pb-4 grid grid-cols-2 gap-3 border-t border-border pt-3">
          {children}
        </div>
      )}
    </div>
  );
}

interface InputPanelProps {
  inputs: CalculatorInputs;
  onChange: (inputs: CalculatorInputs) => void;
}

export function InputPanel({ inputs, onChange }: InputPanelProps) {
  const set = <K extends keyof CalculatorInputs>(key: K, val: CalculatorInputs[K]) =>
    onChange({ ...inputs, [key]: val });

  const gatewayOptions = [
    { value: "razorpay", label: `Razorpay (${GATEWAY_FEES.razorpay}%)` },
    { value: "cashfree", label: `Cashfree (${GATEWAY_FEES.cashfree}%)` },
    { value: "payu", label: `PayU (${GATEWAY_FEES.payu}%)` },
    { value: "custom", label: "Custom" },
  ];

  return (
    <div className="flex flex-col gap-3">
      <Section title="Product Details" icon="📦">
        <InputField label="Selling Price" value={inputs.sellingPrice} onChange={(v) => set("sellingPrice", v)} prefix="₹" />
        <InputField label="Product Cost (COGS)" value={inputs.productCost} onChange={(v) => set("productCost", v)} prefix="₹" />
        <InputField label="Quantity Sold" value={inputs.quantitySold} onChange={(v) => set("quantitySold", v)} className="col-span-2" />
      </Section>

      <Section title="Shipping & Returns" icon="🚚">
        <InputField label="Shipping Cost/Order" value={inputs.shippingCostPerOrder} onChange={(v) => set("shippingCostPerOrder", v)} prefix="₹" />
        <InputField label="COD Charges/Order" value={inputs.codCharges} onChange={(v) => set("codCharges", v)} prefix="₹" />
        <InputField label="RTO Rate" value={inputs.rtoRate} onChange={(v) => set("rtoRate", v)} suffix="%" min={0} max={100} step={0.5} helper="Return to Origin rate" className="col-span-2" />
      </Section>

      <Section title="Payment Gateway" icon="💳">
        <SelectField
          label="Gateway"
          value={inputs.gatewayType}
          onChange={(v) => {
            const type = v as CalculatorInputs["gatewayType"];
            set("gatewayType", type);
            if (type !== "custom") set("gatewayFeePercent", GATEWAY_FEES[type]);
          }}
          options={gatewayOptions}
          className="col-span-2"
        />
        <InputField
          label="Gateway Fee"
          value={inputs.gatewayFeePercent}
          onChange={(v) => set("gatewayFeePercent", v)}
          suffix="%"
          step={0.1}
        />
        <InputField
          label="GST on Gateway Fee"
          value={inputs.gstOnGatewayFees}
          onChange={(v) => set("gstOnGatewayFees", v)}
          suffix="%"
          step={0.5}
        />
      </Section>

      <Section title="Advertising" icon="📣">
        <InputField label="Total Ad Spend" value={inputs.totalAdSpend} onChange={(v) => set("totalAdSpend", v)} prefix="₹" className="col-span-2" />
        <InputField label="Impressions" value={inputs.impressions} onChange={(v) => set("impressions", v)} />
        <InputField label="Clicks" value={inputs.clicks} onChange={(v) => set("clicks", v)} />
        <InputField label="Add To Carts" value={inputs.addToCarts} onChange={(v) => set("addToCarts", v)} />
        <InputField label="Checkouts" value={inputs.initiateCheckouts} onChange={(v) => set("initiateCheckouts", v)} />
        <InputField label="Purchases" value={inputs.purchases} onChange={(v) => set("purchases", v)} className="col-span-2" />
      </Section>

      <Section title="Store Metrics" icon="🏪" defaultOpen={false}>
        <InputField label="Conversion Rate" value={inputs.conversionRate} onChange={(v) => set("conversionRate", v)} suffix="%" step={0.1} />
        <InputField label="Returning Customer %" value={inputs.returningCustomerRate} onChange={(v) => set("returningCustomerRate", v)} suffix="%" />
        <InputField label="AOV Override" value={inputs.aovOverride} onChange={(v) => set("aovOverride", v)} prefix="₹" helper="Leave 0 to use selling price" className="col-span-2" />
      </Section>
    </div>
  );
}
