import { HeroSection } from "@/components/sections/HeroSection";
import { ProblemSection } from "@/components/sections/ProblemSection";
import { StorySection } from "@/components/sections/StorySection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { ReflectionSection } from "@/components/sections/ReflectionSection";
import { MemoryGraphSection } from "@/components/sections/MemoryGraphSection";
import { ArchitectureSection } from "@/components/sections/ArchitectureSection";
import { PrivacySection } from "@/components/sections/PrivacySection";
import { BuiltWithSection } from "@/components/sections/BuiltWithSection";
import { WhyCogneeSection } from "@/components/sections/WhyCogneeSection";
import { VisionSection } from "@/components/sections/VisionSection";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col overflow-x-hidden selection:bg-primary/20">
      <HeroSection />
      <ProblemSection />
      <StorySection />
      <FeaturesSection />
      <ReflectionSection />
      <MemoryGraphSection />
      <ArchitectureSection />
      <PrivacySection />
      <BuiltWithSection />
      <WhyCogneeSection />
      <VisionSection />
      <Footer />
    </main>
  );
}
