import { Navbar } from "@/components/Navbar";
import { Hero } from "@/sections/hero/Hero";
import { ProductSection } from "@/sections/product/ProductSection";
import { ResourcesSection } from "@/sections/resources/ResourcesSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ProductSection />
        <ResourcesSection />
      </main>
    </>
  );
}
