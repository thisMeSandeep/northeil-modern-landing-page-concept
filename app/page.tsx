import { Navbar } from "@/components/Navbar";
import { Hero } from "@/sections/hero/Hero";
import { ProductSection } from "@/sections/product/ProductSection";
import { ResourcesSection } from "@/sections/resources/ResourcesSection";
import { CompanySection } from "@/sections/company/CompanySection";
import { PricingSection } from "@/sections/pricing/PricingSection";
import { SiteFooter } from "@/sections/footer/SiteFooter";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ProductSection />
        <ResourcesSection />
        <CompanySection />
        <PricingSection />
      </main>
      <SiteFooter />
    </>
  );
}
