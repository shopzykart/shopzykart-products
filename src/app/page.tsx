import { Header } from "@/components/layout/Header";
import { CalculatorMain } from "@/components/calculator/CalculatorMain";
import { FAQSection } from "@/components/layout/FAQSection";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <CalculatorMain />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FAQSection />
        </div>
      </main>
      <footer className="border-t border-border py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs text-muted-foreground">
            Free tool for Indian ecommerce sellers. Supports Shopify, WooCommerce, Meesho, Amazon India, and all D2C brands.
          </p>
        </div>
      </footer>
    </div>
  );
}
