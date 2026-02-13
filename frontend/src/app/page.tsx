import HeroSlider from "@/components/HeroSlider";
import IndustriesServed from "@/components/IndustriesServed";
import ServicesSection from "@/components/ServicesSection";
import StatsSection from "@/components/StatsSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import DifferentiationSection from "@/components/DifferentiationSection";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSlider />
      <IndustriesServed />
      <ServicesSection />
      <StatsSection />
      <WhyChooseUs />
      <DifferentiationSection />
      {/* Additional sections can be added here */}
    </div>
  );
}
