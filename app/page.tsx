import FeatureGrid from "@/components/FeatureGrid";
import Hero from "@/components/Hero";
import NavigationBar from "@/components/NavigationBar";
import Pricing from "@/components/Pricing";
import Showcase from "@/components/Showcase";
import SiteFooter from "@/components/SiteFooter";
import StudioSection from "@/components/StudioSection";
import TestimonialMarquee from "@/components/TestimonialMarquee";

export default function Page() {
  return (
    <main className="relative">
      <NavigationBar />
      <div className="pt-24">
        <Hero />
        <FeatureGrid />
        <StudioSection />
        <Showcase />
        <TestimonialMarquee />
        <Pricing />
        <SiteFooter />
      </div>
    </main>
  );
}
