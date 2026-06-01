import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Indian Ecommerce Profit & ROAS Calculator — Free Tool for D2C Brands",
  description:
    "Calculate ecommerce profit, break-even ROAS, CPA, shipping costs, and get AI-powered recommendations. Free calculator for Indian Shopify, WooCommerce, and D2C brands. Supports Razorpay, Cashfree & PayU fees.",
  keywords: [
    "ecommerce profit calculator india",
    "shopify profit calculator india",
    "roas calculator india",
    "break even roas calculator",
    "ecommerce margin calculator",
    "cashfree fee calculator",
    "razorpay fee calculator",
  ],
  openGraph: {
    title: "Indian Ecommerce Profit & ROAS Calculator",
    description:
      "Free tool to calculate profitability, break-even ROAS, CPA & get AI recommendations for Indian ecommerce stores.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Indian Ecommerce Profit & ROAS Calculator",
    description: "Calculate your ecommerce profitability with Indian-specific costs (RTO, COD, Razorpay/Cashfree fees).",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "WebApplication",
                  name: "Indian Ecommerce Profit & ROAS Calculator",
                  applicationCategory: "BusinessApplication",
                  description:
                    "Free online calculator for Indian ecommerce store owners to calculate profit, ROAS, break-even metrics and get AI-powered recommendations.",
                  offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
                  featureList: [
                    "ROAS Calculator",
                    "Break-Even ROAS Calculator",
                    "Profit Margin Calculator",
                    "Razorpay Fee Calculator",
                    "Cashfree Fee Calculator",
                    "RTO Loss Calculator",
                    "AI Business Recommendations",
                    "Growth Simulator",
                  ],
                },
                {
                  "@type": "FAQPage",
                  mainEntity: [
                    {
                      "@type": "Question",
                      name: "How do I calculate ROAS for Indian ecommerce?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "ROAS = Total Revenue ÷ Total Ad Spend. For Indian ecommerce, factor in RTO rates, COD charges, and gateway fees to get accurate break-even ROAS.",
                      },
                    },
                    {
                      "@type": "Question",
                      name: "What is a good profit margin for Indian D2C brands?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "A healthy net profit margin is 15-25% for Indian D2C brands. Above 25% is excellent for scaling advertising.",
                      },
                    },
                  ],
                },
              ],
            }),
          }}
        />
      </head>
      <body className={`${inter.className} antialiased min-h-screen bg-background text-foreground`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
