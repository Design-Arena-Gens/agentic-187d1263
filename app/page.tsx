import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FeatureHighlights from "@/components/FeatureHighlights";
import MenuUploader from "@/components/MenuUploader";
import TranslationShowcase from "@/components/TranslationShowcase";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-surface text-white">
      <Header />
      <main className="flex-1">
        <Hero />
        <FeatureHighlights />
        <MenuUploader />
        <TranslationShowcase />
        <Testimonials />
        <FAQ />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
