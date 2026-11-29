import { Comparison } from "@/features/landing/Comparison";
import { FAQ } from "@/features/landing/FAQ";
import { Features } from "@/features/landing/Features";
import { FeatureShowcase } from "@/features/landing/FeatureShowcase";
import { FinalCta } from "@/features/landing/FinalCta";
import { Footer } from "@/features/landing/Footer";
import { Header } from "@/features/landing/Header";
import { Hero } from "@/features/landing/Hero";
import { HowItWorks } from "@/features/landing/HowItWorks";
import Pricing from "@/features/landing/Pricing";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <div className="lk-hero relative">
        <Header />
        <Hero />
      </div>
      <Features />
      <FeatureShowcase />
      <HowItWorks />
      <Pricing />
      <Comparison />
      <FAQ />
      <FinalCta />
      <Footer />
    </main>
  );
}
