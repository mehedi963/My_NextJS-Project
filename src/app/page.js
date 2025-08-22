import Image from "next/image";
import ProductsSection from "./components/products/page";
import Hero from "@/components/Hero";

// Force dynamic rendering to avoid build-time issues
export const dynamic = 'force-dynamic';

export default function Home() {
  return (
    <div>
      <Hero></Hero>
      <ProductsSection></ProductsSection>
    </div>
  );
}
