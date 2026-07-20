import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ServiceAreas from "@/components/ServiceAreas";
import AboutSales from "@/components/AboutSales";
import TestDrive from "@/components/TestDrive";
import FeaturedProducts from "@/components/FeaturedProducts";
import ProductCatalog from "@/components/ProductCatalog";
import Promo from "@/components/Promo";
import WhyUs from "@/components/WhyUs";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import FloatingCTA from "@/components/FloatingCTA";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <AboutSales />
        <ServiceAreas />
        <TestDrive />
        <FeaturedProducts />
        <ProductCatalog />
        <Promo />
        <WhyUs />
        <Testimonials />
        <Contact />
      </main>
      <FloatingCTA />
    </>
  );
}