"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    q: "How do I calculate ROAS for my Indian ecommerce store?",
    a: "ROAS (Return on Ad Spend) = Total Revenue ÷ Total Ad Spend. For example, if you spent ₹10,000 on ads and generated ₹40,000 in revenue, your ROAS is 4x. Use this calculator to get your exact ROAS with all Indian-specific costs factored in.",
  },
  {
    q: "What is a good ROAS for Indian ecommerce?",
    a: "A good ROAS depends on your margins. For most Indian D2C brands with 50-60% gross margins, a ROAS of 3x-4x is healthy. This calculator computes your break-even ROAS automatically based on your actual costs.",
  },
  {
    q: "How are Razorpay and Cashfree fees calculated?",
    a: "Razorpay charges 2% per transaction (plus GST), while Cashfree charges 1.75%. This calculator applies the correct fee for your selected gateway and includes 18% GST on gateway fees as required by Indian tax law.",
  },
  {
    q: "What is a good profit margin for Indian ecommerce?",
    a: "A healthy net profit margin for Indian ecommerce is 15-25%. Below 10% is risky with little buffer for scaling. Above 25% is excellent and means you can aggressively scale advertising.",
  },
  {
    q: "How do I reduce RTO (Return to Origin) rate?",
    a: "To reduce RTO: (1) Implement NDR (Non-Delivery Report) calling workflows, (2) Offer prepaid discounts of ₹50-100 to shift COD orders to prepaid, (3) Block high-risk pincodes with historical RTO > 40%, (4) Use address verification at checkout.",
  },
  {
    q: "What is break-even ROAS and how is it calculated?",
    a: "Break-even ROAS is the minimum ROAS needed to cover all non-ad costs. Formula: Break-Even ROAS = Gross Revenue ÷ (Gross Revenue - Non-Ad Variable Costs). Any ROAS above this means profitable advertising.",
  },
  {
    q: "How do I use this calculator for Shopify stores?",
    a: "Enter your Shopify store's selling price, product cost, and shipping rates. Select your payment gateway (Razorpay/Cashfree are most common on Shopify India). Input your Meta/Google Ads data to get complete profitability analysis.",
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-border last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-start justify-between gap-4 py-4 text-left"
      >
        <span className="text-sm font-medium">{q}</span>
        <ChevronDown
          className={cn(
            "h-4 w-4 shrink-0 text-muted-foreground transition-transform",
            open && "rotate-180"
          )}
        />
      </button>
      {open && (
        <p className="pb-4 text-sm text-muted-foreground leading-relaxed">{a}</p>
      )}
    </div>
  );
}

export function FAQSection() {
  return (
    <section id="faq" className="py-12 border-t border-border">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-2xl font-bold mb-2 text-center">
          Frequently Asked Questions
        </h2>
        <p className="text-muted-foreground text-center mb-8 text-sm">
          Everything you need to know about ecommerce profitability in India
        </p>
        <div className="rounded-xl border border-border bg-card px-6">
          {faqs.map((faq, i) => (
            <FAQItem key={i} q={faq.q} a={faq.a} />
          ))}
        </div>
      </div>
    </section>
  );
}
