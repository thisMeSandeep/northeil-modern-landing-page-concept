import { Navbar } from "@/components/Navbar";
import { Hero } from "@/sections/hero/Hero";
import { ProductSection } from "@/sections/product/ProductSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ProductSection />
      </main>
    </>
  );
}
