import { Navbar } from "@/components/Navbar";
import { Hero } from "@/sections/hero/Hero";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
      </main>
    </>
  );
}
